---
name: PrefabIQ Partner Punchlist
overview: A detailed partner punchlist for prefabiq.io covering what is real today vs mocked, what data/product work is still needed, and gaps in billing, email, auth, and marketplace features. Formatted so you can paste straight into a Google Doc.
todos:
  - id: paste-doc
    content: Paste punchlist into Google Doc and assign owners/dates with partner
    status: pending
  - id: nav-honesty
    content: Decide which mocked nav items stay visible vs Coming soon / hidden
    status: pending
  - id: billing-scope
    content: Scope Stripe products/entitlements before keeping Pricing/Advertise live
    status: pending
  - id: data-backlog
    content: "Prioritize data models: Pros, AssetIQ passport, News CMS, Factories"
    status: pending
isProject: false
---

# PrefabIQ Partner Punchlist

**Site:** https://www.prefabiq.io/
**Repo:** mobile-homes (Vue + Convex)
**Purpose:** Shared punchlist of what works, what’s mocked, and what still needs data/build work.

---

## 1. Snapshot — what’s real vs mocked

### Real (wired to Convex)
- Home feed + search (card / list / map)
- Listing detail, favorites, compare, closings
- Dealer directory + dealer workspace (listings, team, insights)
- Auth: signup / login / forgot+reset password
- Profile edit (name, phone, photo)
- Admin: approve listings, dealers, users; create dealers; impersonate
- In-app messaging + “listing favorited” notifications

### Mocked / preview UI only
- AssetIQ (digital home passport)
- Find a Pro + manufacturer directory
- Insights / News
- Advertise + Spotlight campaigns
- Pricing / Professional+ memberships
- Career workspace (+ public pro profile)
- Contractor estimate builder
- Roadmap page

### Partial
- Sell page (marketing shell; Create listing routes into real dealer/signup flows)
- Team invites (token + accept works; **email not sent**)
- Listing “Schedule tour / Make offer / Get financing…” chips (only draft a dealer message)

---

## 2. Product surfaces — detailed punchlist

### A. Marketplace core (highest leverage to polish)

**Home (`/`)**
- [ ] Decide empty-state strategy when inventory is thin
- [ ] Confirm hero search → search page query behavior is what you want for launch messaging

**Search (`/search`)**
- [ ] Validate filters that matter for MH/modular (asset type, state, price, sale/rent)
- [ ] Decide if “tiny house” remains a first-class filter (nav already dropped Tiny Homes)
- [ ] Map pin card UX QA on desktop + mobile
- [ ] Performance with larger inventory

**Listing detail (`/listings/:id`)**
- [ ] Decide which action chips are real products vs remove/hide:
  - Schedule tour
  - Request quote
  - Make offer
  - Make deposit
  - Get financing
  - Get insurance
- [ ] If kept: need workflows, statuses, notifications, and dealer-side inbox handling (today they only prefill a message)
- [ ] Guest contact without login? (currently login-gated messaging)

**Favorites / Compare**
- [ ] Compare field set (what buyers actually need side-by-side)
- [ ] Shareable compare link? (not built)

**Closings (`/closings`)**
- [ ] Confirm sold/lease data quality and privacy rules for public display

**Dealers**
- [ ] Public dealer pages: required fields, logo quality bar
- [ ] Individual / non-org sellers: `/manage-listings` still dumps many users toward seller signup — clarify seller persona path
- [ ] Listing fee policy (“first 5 free…”) is **copy only** — not enforced in backend

---

### B. Sell (`/sell`)

- [ ] Finish end-to-end “list a home” story for the personas you actually want at launch (dealer vs private seller)
- [ ] Enforce or remove pricing claims:
  - First 5 active listings free
  - Extra listing $4.99/mo or 5 for $19.99/mo
- [ ] Photo verification rules (copy says real photos required — need moderation/checklist)
- [ ] “Advertise with us” currently leads into unpaid preview surfaces

---

### C. Find a Pro (`/pros`) — **needs data model**

Today: sample profiles from `prefabSample.ts` (“sample matches”, sponsored sample).

**Data / product needed**
- [ ] Pro account type(s): manufacturer, dealer, contractor, loan officer, insurance, transporter, etc.
- [ ] Profile fields: specialties, licenses, years experience, service territories (geo), ratings, response time
- [ ] Organic ranking rules vs paid placement
- [ ] Claim / verify flow
- [ ] Search by service territory (not just office address) — called out in UI as future
- [ ] CTAs that actually message / request appointment
- [ ] Public profile pages (today `/career/public` is a hardcoded “Jordan David” sample)

---

### D. Manufacturers (`/manufacturers`) — **needs data**

Today: seed `factories` list; “Claim this factory” is preview-only.

- [ ] Canonical factory records (name, brands, states served, plant locations)
- [ ] Ownership / claim + verification
- [ ] Link factories ↔ dealers ↔ listings
- [ ] Public factory detail pages (beyond expand row)

---

### E. Insights / News (`/news`) — **needs content system**

Today: 3 hardcoded “Coming soon · sample preview” cards.

- [ ] CMS or Convex articles table (title, body, author, publish date, tags, hero image)
- [ ] Editorial workflow / who publishes
- [ ] Or remove Insights from primary nav/footer until ready

---

### F. AssetIQ (`/assetiq`, `/my-home`) — **fully mocked; needs major build**

Today: illustrative passport ($189,900 / $142,000 / “Not available”); all actions show “Preview only”.

**Data model needed**
- [ ] Home passport entity owned by a user (VIN/serial/HUD, address, year, manufacturer, model, photos)
- [ ] Document vault (title, data plate, sales agreement, permits, HUD labels) + upload storage
- [ ] Financing records (loan balance, lender, payment history) — source of truth?
- [ ] Insurance policy storage + quote request workflow
- [ ] Valuation / equity engine (or honest “insufficient comps” forever until data exists)
- [ ] Sharing / trade-in / sell-my-home handoffs into marketplace

**Product decisions**
- [ ] Free vs AssetIQ+ paid tier (pricing page shows $2.99/mo or $24.99/yr — **no checkout**)
- [ ] Should AssetIQ stay on mobile bottom nav while preview-only?

---

### G. Pricing + subscriptions — **no billing stack**

Today: static plans from `prefabSample.individualPlans`; “Preview plan” → Spotlight; no Stripe.

**Hardcoded plan numbers currently shown**
- Basic $0
- Professional+ ~$9.99/mo
- Local / Contractor Local ~$19.99–$24.99
- Statewide ~$59.99
- Multi-state loan officer ~$99.99
- AssetIQ+ $2.99/mo or $24.99/yr
- Ad tiers on Advertise: Local $19.99 / Regional $49.99 / Statewide $99.99 per month
- Bundled “impressions” and campaign counts are sample integers

**Build needed**
- [ ] Choose billing provider (Stripe assumed)
- [ ] Products/prices in Stripe + webhook handling
- [ ] Customer portal (cancel / change plan)
- [ ] Entitlements in Convex (which features unlock per plan)
- [ ] Enforce listing caps / ad inventory against subscription
- [ ] Tax, invoices, receipts, failed-payment handling
- [ ] Until live: mark Pricing / Advertise / Spotlight clearly “Coming soon” or hide paid CTAs

---

### H. Advertise + Spotlight

Today: preview UI; “no billing or delivery”; Phase 3 language in copy.

- [ ] Ad products definition (who can buy, what inventory, what placements)
- [ ] Campaign entity: budget, territory, creative, dates, status
- [ ] Delivery / impression tracking
- [ ] Compliance / approval for ads
- [ ] Separation of organic ranking vs paid (copy already promises this)

---

### I. Professional+ / Career (`/career`)

Today: admin-only sample workspace; public profile is illustrative.

- [ ] Who is Professional+ for at launch?
- [ ] Private tools: contacts CRM, availability calendar, privacy settings, deal pipeline, AI briefing — all currently fake/static
- [ ] Public profile publishing from real account data
- [ ] Message / Request appointment must create real threads or leads
- [ ] Ungate from admin-only when product is ready

---

### J. Contractors estimate (`/contractors`)

Today: local calculator; Print works; “Preview quote delivery” does nothing.

- [ ] Save estimates to backend
- [ ] Send quote (email/PDF) to customer
- [ ] Tie to contractor identity / pro account

---

## 3. Platform / ops gaps (not page-specific)

### Auth & security
- [ ] Current auth is email+password with user blob in `localStorage`; APIs mostly trust an email string — **not production-grade session/JWT auth**
- [ ] `emailVerified` is set true at signup with no verification email
- [ ] Impersonation is client-side swap — fine for admin tooling, document risk
- [ ] Decide path: harden current auth vs migrate to Convex Auth / Clerk / Auth.js

### Email (Resend)
| Flow | Status |
|------|--------|
| Password reset | Works if `RESEND_API_KEY` + verified domain + `SITE_URL` / `EMAIL_FROM` set |
| Team invite email | **Not wired** — copy/share link only |
| New message / notification emails | **Missing** |
| Listing inquiry email | Backend exists; listing UI uses in-app chat instead |
| Signup verification | **Missing** |

**Ops checklist**
- [ ] Confirm Resend domain for prefabiq.io is verified in prod
- [ ] Confirm Convex env: `RESEND_API_KEY`, `SITE_URL=https://www.prefabiq.io`, `EMAIL_FROM`
- [ ] Wire invite emails
- [ ] Decide which events send email (message, favorite, listing approved, invite)

### Listing lifecycle leftovers
- [ ] No hard-delete listing (archive/sold/reject only)
- [ ] Paid listing caps not enforced
- [ ] Notification types beyond `LISTING_FAVORITED` (approved, rejected, invite, etc.)

### Content / seed data for launch
- [ ] Enough real APPROVED listings + quality photos
- [ ] Enough approved dealers
- [ ] Decide sample/demo listings policy on production

### Nav honesty (recommended quick wins)
- [ ] Primary nav currently advertises incomplete products: Pros, Insights, AssetIQ, Advertise, Pricing
- [ ] Mobile bottom nav promotes AssetIQ while it’s a stub
- [ ] `/roadmap` exists but isn’t linked — keep internal or publish deliberately
- [ ] Orphan routes only reachable from other previews: contractors, manufacturers, spotlight, career/public

---

## 4. Suggested work streams for you + partner

Use this as swimlanes (can assign owners in the Doc):

1. **Marketplace launch readiness** — inventory quality, dealer onboarding, listing actions policy, sell path clarity
2. **Billing** — Stripe + entitlements + stop/replace fake paid CTAs
3. **Pro network** — data model + directory + profiles + messaging (Pros / manufacturers / career)
4. **AssetIQ** — passport schema + docs + whether it stays in main nav
5. **Content** — Insights/CMS or demote nav item
6. **Email & auth hardening** — invites, verification, sessions, transactional email matrix
7. **Ads** — only after traffic + compliance story (already noted in UI copy)

---

## 5. Suggested priority order

1. **Nav / messaging honesty** — don’t imply subscriptions, AssetIQ storage, or pro search are live if they aren’t
2. **Ops: Resend + invite email + env confirmation on prod**
3. **Marketplace depth** — listing action chips policy; seller path; listing fee enforcement or remove claims
4. **Auth hardening** before serious growth
5. **Billing** before Pricing/Advertise stay in main nav
6. **Pros directory data** if “Find a Pro” stays primary
7. **AssetIQ real storage** if it stays a bottom-nav pillar
8. **News CMS**
9. **Ad delivery / Professional+ workspace** (later phases — matches current roadmap language)

---

## 6. One-line status by URL (quick reference)

| URL | Status |
|-----|--------|
| `/` | Real listings |
| `/search` | Real |
| `/listings/:id` | Real (+ stub action chips) |
| `/sell` | Partial marketing |
| `/pros` | Sample data |
| `/news` | Sample / coming soon |
| `/assetiq` | Mock passport |
| `/advertise` | Mock pricing |
| `/pricing` | Mock plans / no checkout |
| `/spotlight` | Preview only |
| `/career` | Admin-only sample |
| `/career/public` | Hardcoded sample |
| `/manufacturers` | Seed / claim preview |
| `/contractors` | Local calculator |
| `/compare` `/favorites` | Real |
| `/dealers` `/dealers/:id` | Real |
| `/closings` | Real |
| Auth + `/profile` | Real |
| `/admin/*` | Real |
| `/roadmap` | Static / unlinked |

---

*Generated from the current `mobile-homes` repo against the PrefabIQ product surface. Update this Doc as items ship.*
