import { v } from "convex/values";
import { mutation, query } from "./_generated/server";
import { internal } from "./_generated/api";
import type { Id } from "./_generated/dataModel";
import { getOrganizationOwner, getUserByEmailDoc, isUserAdmin, canManageOrganization } from "./helpers";
import {
  listingAssetType,
  listingDetailsValidator,
  listingSectionValidator,
  listingType,
} from "./listingValidators";

const listingTopLevelPatch = {
  title: v.optional(v.string()),
  description: v.optional(v.string()),
  listingType: v.optional(listingType),
  assetType: v.optional(listingAssetType),
  priceCents: v.optional(v.number()),
  lotRentCents: v.optional(v.number()),
  beds: v.optional(v.number()),
  baths: v.optional(v.number()),
  sqft: v.optional(v.number()),
  yearBuilt: v.optional(v.number()),
  manufacturer: v.optional(v.string()),
  model: v.optional(v.string()),
  modelNumber: v.optional(v.string()),
  widthFeet: v.optional(v.number()),
  lengthFeet: v.optional(v.number()),
  address1: v.optional(v.string()),
  city: v.optional(v.string()),
  state: v.optional(v.string()),
  zip: v.optional(v.string()),
  lat: v.optional(v.number()),
  lng: v.optional(v.number()),
  communityName: v.optional(v.string()),
  condition: v.optional(v.string()),
  propertyScope: v.optional(v.string()),
  inventoryType: v.optional(v.string()),
  sellerRole: v.optional(v.string()),
  sections: v.optional(v.string()),
  ceilingHeight: v.optional(v.string()),
  stories: v.optional(v.string()),
  titleStatus: v.optional(v.string()),
  warrantyStatus: v.optional(v.string()),
  priceScope: v.optional(v.string()),
  depositCents: v.optional(v.number()),
  readyDate: v.optional(v.string()),
  negotiable: v.optional(v.boolean()),
  photoClassification: v.optional(v.string()),
  matterportUrl: v.optional(v.string()),
  videoUrl: v.optional(v.string()),
  financingOptions: v.optional(v.array(v.string())),
  enabledActions: v.optional(v.array(v.string())),
  priceIncludes: v.optional(v.array(v.string())),
  details: v.optional(listingDetailsValidator),
};

function stripPrivateFromDetails(details: Record<string, unknown> | undefined) {
  if (!details) return undefined;
  const { serialNumber, hudLabel, ...publicDetails } = details;
  return publicDetails;
}

function stripPrivateListingFields(listing: Record<string, unknown>, includePrivate: boolean) {
  if (includePrivate) return listing;
  return {
    ...listing,
    details: stripPrivateFromDetails(listing.details as Record<string, unknown> | undefined),
  };
}

async function attachDocuments(ctx: any, listing: any) {
  const docs = await ctx.db
    .query("listing_document")
    .withIndex("by_listing", (q: any) => q.eq("listingId", listing._id))
    .collect();
  docs.sort((a: any, b: any) => a.createdAt - b.createdAt);
  const withUrls = await Promise.all(
    docs.map(async (doc: any) => ({
      ...doc,
      url: await ctx.storage.getUrl(doc.storageId),
    })),
  );
  return { ...listing, documents: withUrls };
}

async function enrichListing(
  ctx: any,
  listing: any,
  opts: { includePrivateDetails?: boolean } = {},
) {
  const withImages = await attachImages(ctx, listing);
  const withDocs = await attachDocuments(ctx, withImages);
  return stripPrivateListingFields(withDocs, !!opts.includePrivateDetails);
}

function mergeListingDetails(
  existing: Record<string, unknown> | undefined,
  patch: Record<string, unknown> | undefined,
) {
  if (!patch) return existing;
  return { ...(existing ?? {}), ...patch };
}

const TOP_LEVEL_STRING_FIELDS = [
  "title",
  "description",
  "manufacturer",
  "model",
  "modelNumber",
  "address1",
  "city",
  "zip",
  "communityName",
  "condition",
  "propertyScope",
  "inventoryType",
  "sellerRole",
  "sections",
  "ceilingHeight",
  "stories",
  "titleStatus",
  "warrantyStatus",
  "priceScope",
  "readyDate",
  "photoClassification",
  "matterportUrl",
  "videoUrl",
] as const;

function applyListingPatch(
  patch: Record<string, unknown>,
  args: Record<string, unknown>,
  opts?: { trimState?: boolean },
) {
  const scalarFields = [
    "listingType",
    "assetType",
    "priceCents",
    "lotRentCents",
    "beds",
    "baths",
    "sqft",
    "yearBuilt",
    "widthFeet",
    "lengthFeet",
    "lat",
    "lng",
    "depositCents",
    "negotiable",
    "financingOptions",
    "enabledActions",
    "priceIncludes",
  ] as const;

  for (const field of scalarFields) {
    const val = args[field];
    if (val !== undefined) patch[field] = val;
  }

  for (const field of TOP_LEVEL_STRING_FIELDS) {
    const val = args[field];
    if (val !== undefined) {
      patch[field] = typeof val === "string" ? val.trim() : val;
    }
  }

  if (args.state !== undefined) {
    const st = String(args.state).trim().toUpperCase();
    patch.state = opts?.trimState !== false ? st : args.state;
  }

  if (args.details !== undefined) {
    patch.details = args.details;
  }
}

async function requireListingManager(
  ctx: any,
  userEmail: string,
  listingId: Id<"listing">,
) {
  const user = await getUserByEmailDoc(ctx, userEmail);
  if (!user) throw new Error("Unauthorized");
  const listing = await ctx.db.get(listingId);
  if (!listing) throw new Error("Listing not found");
  if (!(await canManageOrganization(ctx, user._id, listing.organizationId))) {
    throw new Error("Unauthorized");
  }
  return { user, listing, isAdmin: await isUserAdmin(ctx, user._id) };
}

async function attachImages(ctx: any, listing: any) {
  const images = await ctx.db
    .query("listing_image")
    .withIndex("by_listing", (q: any) => q.eq("listingId", listing._id))
    .collect();
  images.sort((a: any, b: any) => a.sortOrder - b.sortOrder);

  const withUrls = await Promise.all(
    images.map(async (img: any) => ({
      ...img,
      url: await ctx.storage.getUrl(img.storageId),
    })),
  );

  return { ...listing, images: withUrls };
}

async function attachOrgSummary(ctx: any, listing: any) {
  const org = await ctx.db.get(listing.organizationId);
  return {
    ...listing,
    organizationName: org?.name ?? "Seller",
    organizationId: listing.organizationId,
  };
}

function resolveAssetType(listing: any): "MOBILE_HOME" | "TINY_HOUSE" {
  return listing.assetType === "TINY_HOUSE" ? "TINY_HOUSE" : "MOBILE_HOME";
}

function passesFilters(listing: any, args: any) {
  if (listing.status !== "APPROVED") return false;
  if (args.listingType && listing.listingType !== args.listingType) return false;
  if (args.assetType && resolveAssetType(listing) !== args.assetType) return false;
  if (args.state && listing.state !== args.state) return false;
  if (args.minPrice != null && listing.priceCents < args.minPrice) return false;
  if (args.maxPrice != null && listing.priceCents > args.maxPrice) return false;
  if (args.beds != null && (listing.beds ?? 0) < args.beds) return false;
  if (args.bounds) {
    const { north, south, east, west } = args.bounds;
    if (listing.lat > north || listing.lat < south || listing.lng > east || listing.lng < west) {
      return false;
    }
  }
  if (args.query) {
    const q = args.query.toLowerCase();
    const hay = `${listing.title} ${listing.city} ${listing.state} ${listing.zip} ${listing.communityName ?? ""} ${listing.manufacturer ?? ""} ${listing.model ?? ""}`.toLowerCase();
    if (!hay.includes(q)) return false;
  }
  return true;
}

export const getListingStats = query({
  args: {},
  handler: async (ctx) => {
    const listings = await ctx.db.query("listing").collect();
    const approved = listings.filter((l) => l.status === "APPROVED");
    return {
      forSale: approved.filter((l) => l.listingType === "SALE").length,
      forRent: approved.filter((l) => l.listingType === "RENT").length,
      communities: new Set(approved.map((l) => l.communityName).filter(Boolean)).size,
    };
  },
});

export const getRecentlyClosed = query({
  args: {
    limit: v.optional(v.number()),
    listingType: v.optional(v.union(v.literal("SALE"), v.literal("RENT"))),
    state: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const sold = await ctx.db
      .query("listing")
      .withIndex("by_status", (q) => q.eq("status", "SOLD"))
      .collect();

    const filtered = sold.filter((l) => {
      if (args.listingType && l.listingType !== args.listingType) return false;
      if (args.state && l.state !== args.state.trim().toUpperCase()) return false;
      return true;
    });

    const sorted = filtered
      .sort((a, b) => (b.soldAt ?? b.updatedAt) - (a.soldAt ?? a.updatedAt))
      .slice(0, args.limit ?? 12);

    const enriched = [];
    for (const listing of sorted) {
      const withImages = await attachImages(ctx, listing);
      enriched.push(await attachOrgSummary(ctx, withImages));
    }
    return enriched;
  },
});

export const getTrendingThisWeek = query({
  args: {},
  handler: async (ctx) => {
    const weekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
    const all = await ctx.db.query("listing").collect();
    const sold = all.filter((l) => l.status === "SOLD");
    const soldThisWeek = sold.filter((l) => (l.soldAt ?? l.updatedAt) >= weekAgo);
    const pool = soldThisWeek.length >= 3 ? soldThisWeek : sold;

    const topSales = [...pool]
      .filter((l) => l.listingType === "SALE")
      .sort((a, b) => b.priceCents - a.priceCents)
      .slice(0, 5);

    const topSalesEnriched = [];
    for (const listing of topSales) {
      const withImages = await attachImages(ctx, listing);
      topSalesEnriched.push(await attachOrgSummary(ctx, withImages));
    }

    const dealerMap = new Map<string, { organizationId: string; count: number; volumeCents: number }>();
    for (const listing of pool) {
      const key = listing.organizationId;
      const cur = dealerMap.get(key) ?? { organizationId: key, count: 0, volumeCents: 0 };
      cur.count += 1;
      cur.volumeCents += listing.priceCents;
      dealerMap.set(key, cur);
    }
    const trendingDealers = [];
    for (const row of [...dealerMap.values()].sort((a, b) => b.count - a.count || b.volumeCents - a.volumeCents).slice(0, 5)) {
      const org = await ctx.db.get(row.organizationId as Id<"organization">);
      if (!org || org.type !== "SELLER") continue;
      trendingDealers.push({
        organizationId: row.organizationId,
        name: org.name,
        count: row.count,
        volumeCents: row.volumeCents,
      });
    }

    const stateMap = new Map<string, number>();
    for (const listing of pool) {
      stateMap.set(listing.state, (stateMap.get(listing.state) ?? 0) + 1);
    }
    // Also weight active inventory for states with little sold volume
    if (stateMap.size < 3) {
      for (const listing of all.filter((l) => l.status === "APPROVED")) {
        stateMap.set(listing.state, (stateMap.get(listing.state) ?? 0) + 1);
      }
    }
    const trendingStates = [...stateMap.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([state, count]) => ({ state, count }));

    const factoryMap = new Map<string, number>();
    for (const listing of pool) {
      const name = listing.manufacturer?.trim();
      if (!name) continue;
      factoryMap.set(name, (factoryMap.get(name) ?? 0) + 1);
    }
    if (factoryMap.size < 3) {
      for (const listing of all.filter((l) => l.status === "APPROVED" || l.status === "SOLD")) {
        const name = listing.manufacturer?.trim();
        if (!name) continue;
        factoryMap.set(name, (factoryMap.get(name) ?? 0) + 1);
      }
    }
    const trendingFactories = [...factoryMap.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([name, count]) => ({ name, count }));

    return {
      topSales: topSalesEnriched,
      trendingDealers,
      trendingStates,
      trendingFactories,
    };
  },
});


export const getPublicListings = query({
  args: {
    listingType: v.optional(listingType),
    assetType: v.optional(listingAssetType),
    state: v.optional(v.string()),
    minPrice: v.optional(v.number()),
    maxPrice: v.optional(v.number()),
    beds: v.optional(v.number()),
    query: v.optional(v.string()),
    bounds: v.optional(
      v.object({
        north: v.number(),
        south: v.number(),
        east: v.number(),
        west: v.number(),
      }),
    ),
    limit: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const all = await ctx.db.query("listing").collect();
    const filtered = all
      .filter((l) => passesFilters(l, args))
      .sort((a, b) => b.updatedAt - a.updatedAt)
      .slice(0, args.limit ?? 200);

    const enriched = [];
    for (const listing of filtered) {
      const org = await ctx.db.get(listing.organizationId);
      if (!org || org.type !== "SELLER") continue;
      const owner = await getOrganizationOwner(ctx, listing.organizationId);
      if (!owner?.isApproved) continue;
      const enrichedRow = await enrichListing(ctx, listing, { includePrivateDetails: false });
      enriched.push({
        ...(await attachOrgSummary(ctx, enrichedRow)),
        assetType: resolveAssetType(listing),
      });
    }
    return enriched;
  },
});

export const getPublicListing = query({
  args: {
    listingId: v.id("listing"),
    viewerEmail: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const listing = await ctx.db.get(args.listingId);
    if (!listing) return null;

    const org = await ctx.db.get(listing.organizationId);
    if (!org || org.type !== "SELLER") return null;

    const isPublicStatus = listing.status === "APPROVED" || listing.status === "SOLD";
    let canPreviewPrivate = false;
    if (args.viewerEmail) {
      const viewer = await getUserByEmailDoc(ctx, args.viewerEmail);
      if (viewer) {
        canPreviewPrivate =
          (await isUserAdmin(ctx, viewer._id)) ||
          (await canManageOrganization(ctx, viewer._id, listing.organizationId));
      }
    }

    if (!isPublicStatus && !canPreviewPrivate) return null;

    const owner = await getOrganizationOwner(ctx, org._id);
    // Public visitors still require an approved dealer; admins/managers can preview drafts.
    if (!canPreviewPrivate && !owner?.isApproved) return null;

    const enriched = await enrichListing(ctx, listing, {
      includePrivateDetails: canPreviewPrivate,
    });
    const withOrg = await attachOrgSummary(ctx, enriched);
    return {
      ...withOrg,
      organization: org,
      sellerEmail: owner?.email ?? null,
      sellerPhone: org.phone,
      previewOnly: !isPublicStatus,
      canManage: canPreviewPrivate,
    };
  },
});

export const getListingForStudio = query({
  args: {
    userEmail: v.string(),
    listingId: v.id("listing"),
  },
  handler: async (ctx, args) => {
    const { listing } = await requireListingManager(ctx, args.userEmail, args.listingId);
    const enriched = await enrichListing(ctx, listing, { includePrivateDetails: true });
    return await attachOrgSummary(ctx, enriched);
  },
});

export const getOrganizationListings = query({
  args: {
    organizationId: v.id("organization"),
    userEmail: v.optional(v.string()),
    includeNonPublic: v.optional(v.boolean()),
  },
  handler: async (ctx, args) => {
    const listings = await ctx.db
      .query("listing")
      .withIndex("by_organization", (q) => q.eq("organizationId", args.organizationId))
      .collect();

    let canSeePrivate = false;
    if (args.userEmail) {
      const user = await getUserByEmailDoc(ctx, args.userEmail);
      if (user) {
        canSeePrivate = await canManageOrganization(ctx, user._id, args.organizationId);
      }
    }

    const visible = listings.filter((l) => {
      if (l.status === "APPROVED" || l.status === "SOLD") return true;
      return canSeePrivate && args.includeNonPublic;
    });

    visible.sort((a, b) => b.updatedAt - a.updatedAt);
    const enriched = [];
    for (const listing of visible) {
      enriched.push(
        await enrichListing(ctx, listing, { includePrivateDetails: canSeePrivate }),
      );
    }
    return enriched;
  },
});

export const getPendingListings = query({
  args: { adminEmail: v.string() },
  handler: async (ctx, args) => {
    const admin = await getUserByEmailDoc(ctx, args.adminEmail);
    if (!admin || !(await isUserAdmin(ctx, admin._id))) {
      throw new Error("Unauthorized");
    }

    const pending = await ctx.db
      .query("listing")
      .withIndex("by_status", (q) => q.eq("status", "PENDING"))
      .collect();

    const enriched = [];
    for (const listing of pending) {
      enriched.push(await attachOrgSummary(ctx, await attachImages(ctx, listing)));
    }
    return enriched.sort((a, b) => b.createdAt - a.createdAt);
  },
});

export const createListing = mutation({
  args: {
    userEmail: v.string(),
    /** Admins may create a listing for another dealer org. */
    organizationId: v.optional(v.id("organization")),
    /** When true, placeholder address/geo is allowed until the land step is saved. */
    draft: v.optional(v.boolean()),
    title: v.string(),
    description: v.optional(v.string()),
    listingType: listingType,
    assetType: v.optional(listingAssetType),
    priceCents: v.number(),
    lotRentCents: v.optional(v.number()),
    beds: v.optional(v.number()),
    baths: v.optional(v.number()),
    sqft: v.optional(v.number()),
    yearBuilt: v.optional(v.number()),
    manufacturer: v.optional(v.string()),
    model: v.optional(v.string()),
    modelNumber: v.optional(v.string()),
    widthFeet: v.optional(v.number()),
    lengthFeet: v.optional(v.number()),
    address1: v.optional(v.string()),
    city: v.optional(v.string()),
    state: v.optional(v.string()),
    zip: v.optional(v.string()),
    lat: v.optional(v.number()),
    lng: v.optional(v.number()),
    communityName: v.optional(v.string()),
    condition: v.optional(v.string()),
    propertyScope: v.optional(v.string()),
    inventoryType: v.optional(v.string()),
    sellerRole: v.optional(v.string()),
    sections: v.optional(v.string()),
    ceilingHeight: v.optional(v.string()),
    stories: v.optional(v.string()),
    titleStatus: v.optional(v.string()),
    warrantyStatus: v.optional(v.string()),
    priceScope: v.optional(v.string()),
    depositCents: v.optional(v.number()),
    readyDate: v.optional(v.string()),
    negotiable: v.optional(v.boolean()),
    photoClassification: v.optional(v.string()),
    matterportUrl: v.optional(v.string()),
    videoUrl: v.optional(v.string()),
    financingOptions: v.optional(v.array(v.string())),
    enabledActions: v.optional(v.array(v.string())),
    priceIncludes: v.optional(v.array(v.string())),
    details: v.optional(listingDetailsValidator),
  },
  handler: async (ctx, args) => {
    const user = await getUserByEmailDoc(ctx, args.userEmail);
    if (!user) throw new Error("User not found");

    const isAdmin = await isUserAdmin(ctx, user._id);
    const organizationId = args.organizationId ?? user.organizationId;
    if (!organizationId) throw new Error("Dealer organization required");

    if (!isAdmin && user.organizationId !== organizationId) {
      throw new Error("Unauthorized");
    }

    const org = await ctx.db.get(organizationId);
    if (!org || org.type !== "SELLER") {
      throw new Error("Only dealers can create listings");
    }

    if (!isAdmin && !user.isApproved) {
      throw new Error("Dealer account pending approval");
    }

    const draft = args.draft === true;
    const address1 = (args.address1?.trim() || (draft ? "Address pending" : "")).trim();
    const city = (args.city?.trim() || (draft ? "Pending" : "")).trim();
    const state = (args.state?.trim().toUpperCase() || (draft ? "XX" : "")).trim();
    const zip = (args.zip?.trim() || (draft ? "00000" : "")).trim();
    if (!draft && (!address1 || !city || !state || !zip)) {
      throw new Error("Complete address is required");
    }

    const now = Date.now();
    const row: Record<string, unknown> = {
      organizationId,
      createdBy: user._id,
      title: args.title.trim(),
      description: args.description?.trim(),
      listingType: args.listingType,
      assetType: args.assetType ?? "MOBILE_HOME",
      status: "PENDING",
      priceCents: args.priceCents,
      address1,
      city,
      state,
      zip,
      lat: args.lat ?? 0,
      lng: args.lng ?? 0,
      createdAt: now,
      updatedAt: now,
    };

    applyListingPatch(row, args as Record<string, unknown>);

    const listingId = await ctx.db.insert("listing", row as any);
    return listingId;
  },
});

export const updateListing = mutation({
  args: {
    userEmail: v.string(),
    listingId: v.id("listing"),
    ...listingTopLevelPatch,
    detailsMerge: v.optional(v.boolean()),
    status: v.optional(
      v.union(
        v.literal("PENDING"),
        v.literal("APPROVED"),
        v.literal("REJECTED"),
        v.literal("ARCHIVED"),
        v.literal("SOLD"),
      ),
    ),
  },
  handler: async (ctx, args) => {
    const { listing, isAdmin } = await requireListingManager(
      ctx,
      args.userEmail,
      args.listingId,
    );

    const patch: Record<string, unknown> = { updatedAt: Date.now() };
    const { details, detailsMerge, status, userEmail: _e, listingId, ...rest } = args;
    applyListingPatch(patch, rest as Record<string, unknown>);

    if (details !== undefined) {
      patch.details = detailsMerge
        ? mergeListingDetails(listing.details as Record<string, unknown> | undefined, details as Record<string, unknown>)
        : details;
    }

    if (status !== undefined) {
      if (!isAdmin && status === "APPROVED") {
        throw new Error("Only admins can approve listings");
      }
      patch.status = status;
      if (status === "SOLD") {
        patch.soldAt = Date.now();
      }
    } else if (!isAdmin && listing.status === "APPROVED") {
      patch.status = "PENDING";
    }

    await ctx.db.patch(listingId, patch);
    return listingId;
  },
});

export const updateListingSection = mutation({
  args: {
    userEmail: v.string(),
    listingId: v.id("listing"),
    section: listingSectionValidator,
    patch: v.object(listingTopLevelPatch),
    detailsPatch: v.optional(listingDetailsValidator),
  },
  handler: async (ctx, args) => {
    const { listing, isAdmin } = await requireListingManager(
      ctx,
      args.userEmail,
      args.listingId,
    );

    const rowPatch: Record<string, unknown> = { updatedAt: Date.now() };
    applyListingPatch(rowPatch, args.patch as Record<string, unknown>);

    if (args.detailsPatch !== undefined) {
      rowPatch.details = mergeListingDetails(
        listing.details as Record<string, unknown> | undefined,
        args.detailsPatch as Record<string, unknown>,
      );
    }

    if (!isAdmin && listing.status === "APPROVED") {
      rowPatch.status = "PENDING";
    }

    await ctx.db.patch(args.listingId, rowPatch);
    return { listingId: args.listingId, section: args.section };
  },
});

export const markListingSold = mutation({
  args: {
    userEmail: v.string(),
    listingId: v.id("listing"),
  },
  handler: async (ctx, args) => {
    const { listing } = await requireListingManager(ctx, args.userEmail, args.listingId);
    if (listing.status !== "APPROVED" && listing.status !== "SOLD") {
      throw new Error("Only live listings can be marked sold");
    }

    const now = Date.now();
    await ctx.db.patch(args.listingId, {
      status: "SOLD",
      soldAt: now,
      updatedAt: now,
    });
    return args.listingId;
  },
});

export const adminUpdateListingStatus = mutation({
  args: {
    adminEmail: v.string(),
    listingId: v.id("listing"),
    status: v.union(
      v.literal("APPROVED"),
      v.literal("REJECTED"),
      v.literal("ARCHIVED"),
      v.literal("SOLD"),
    ),
  },
  handler: async (ctx, args) => {
    const admin = await getUserByEmailDoc(ctx, args.adminEmail);
    if (!admin || !(await isUserAdmin(ctx, admin._id))) {
      throw new Error("Unauthorized");
    }
    const patch: Record<string, unknown> = {
      status: args.status,
      updatedAt: Date.now(),
    };
    if (args.status === "SOLD") patch.soldAt = Date.now();
    await ctx.db.patch(args.listingId, patch);
    return { success: true };
  },
});

export const canManageListing = query({
  args: {
    userEmail: v.string(),
    listingId: v.id("listing"),
  },
  handler: async (ctx, args) => {
    const user = await getUserByEmailDoc(ctx, args.userEmail);
    if (!user) return false;
    const listing = await ctx.db.get(args.listingId);
    if (!listing) return false;
    return await canManageOrganization(ctx, user._id, listing.organizationId);
  },
});

export const addListingImage = mutation({
  args: {
    userEmail: v.string(),
    listingId: v.id("listing"),
    storageId: v.id("_storage"),
    sortOrder: v.number(),
  },
  handler: async (ctx, args) => {
    await requireListingManager(ctx, args.userEmail, args.listingId);

    return await ctx.db.insert("listing_image", {
      listingId: args.listingId,
      storageId: args.storageId,
      sortOrder: args.sortOrder,
      createdAt: Date.now(),
    });
  },
});

export const removeListingImage = mutation({
  args: {
    userEmail: v.string(),
    imageId: v.id("listing_image"),
  },
  handler: async (ctx, args) => {
    const image = await ctx.db.get(args.imageId);
    if (!image) throw new Error("Image not found");
    await requireListingManager(ctx, args.userEmail, image.listingId);

    const siblings = await ctx.db
      .query("listing_image")
      .withIndex("by_listing", (q) => q.eq("listingId", image.listingId))
      .collect();
    const stillUsed = siblings.some(
      (s) => s._id !== image._id && s.storageId === image.storageId,
    );
    await ctx.db.delete(args.imageId);
    if (!stillUsed) {
      try {
        await ctx.storage.delete(image.storageId);
      } catch {
        // Storage may already be gone
      }
    }
    return { success: true };
  },
});

export const reorderListingImages = mutation({
  args: {
    userEmail: v.string(),
    listingId: v.id("listing"),
    orderedImageIds: v.array(v.id("listing_image")),
  },
  handler: async (ctx, args) => {
    await requireListingManager(ctx, args.userEmail, args.listingId);

    for (let i = 0; i < args.orderedImageIds.length; i += 1) {
      const imageId = args.orderedImageIds[i];
      const image = await ctx.db.get(imageId);
      if (!image || image.listingId !== args.listingId) continue;
      await ctx.db.patch(imageId, { sortOrder: i });
    }
    return { success: true };
  },
});

export const addListingDocument = mutation({
  args: {
    userEmail: v.string(),
    listingId: v.id("listing"),
    storageId: v.id("_storage"),
    fileName: v.string(),
    kind: v.union(v.literal("floorplan"), v.literal("spec"), v.literal("other")),
  },
  handler: async (ctx, args) => {
    await requireListingManager(ctx, args.userEmail, args.listingId);
    return await ctx.db.insert("listing_document", {
      listingId: args.listingId,
      storageId: args.storageId,
      fileName: args.fileName.trim(),
      kind: args.kind,
      createdAt: Date.now(),
    });
  },
});

export const removeListingDocument = mutation({
  args: {
    userEmail: v.string(),
    documentId: v.id("listing_document"),
  },
  handler: async (ctx, args) => {
    const doc = await ctx.db.get(args.documentId);
    if (!doc) throw new Error("Document not found");
    await requireListingManager(ctx, args.userEmail, doc.listingId);
    const siblings = await ctx.db
      .query("listing_document")
      .withIndex("by_listing", (q) => q.eq("listingId", doc.listingId))
      .collect();
    const stillUsed = siblings.some(
      (s) => s._id !== doc._id && s.storageId === doc.storageId,
    );
    await ctx.db.delete(args.documentId);
    if (!stillUsed) {
      try {
        await ctx.storage.delete(doc.storageId);
      } catch {
        // ignore
      }
    }
    return { success: true };
  },
});

export const submitListingInquiry = mutation({
  args: {
    listingId: v.id("listing"),
    name: v.string(),
    email: v.string(),
    message: v.string(),
  },
  handler: async (ctx, args) => {
    const listing = await ctx.db.get(args.listingId);
    if (!listing || listing.status !== "APPROVED") throw new Error("Listing not found");

    await ctx.db.insert("listing_inquiry", {
      listingId: args.listingId,
      name: args.name.trim(),
      email: args.email.trim(),
      message: args.message.trim(),
      createdAt: Date.now(),
    });

    const org = await ctx.db.get(listing.organizationId);
    const owner = org ? await getOrganizationOwner(ctx, org._id) : null;
    if (owner?.email) {
      await ctx.scheduler.runAfter(0, internal.emails.sendListingInquiryEmail, {
        sellerEmail: owner.email,
        listingTitle: listing.title,
        fromName: args.name.trim(),
        fromEmail: args.email.trim(),
        message: args.message.trim(),
      });
    }

    return { success: true };
  },
});
