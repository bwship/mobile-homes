import type { StudioStepId } from './listingStudioOptions'

export type ListingStudioForm = {
  sellerRole: string
  listingType: 'SALE' | 'RENT' | 'RENT_TO_OWN'
  assetType: string
  condition: string
  propertyScope: string
  inventoryType: string
  title: string
  manufacturer: string
  factoryName: string
  model: string
  modelNumber: string
  yearBuilt: string
  serialNumber: string
  hudLabel: string
  titleStatus: string
  warrantyStatus: string
  identityOther: string
  beds: string
  baths: string
  sqft: string
  widthFeet: string
  lengthFeet: string
  sections: string
  ceilingHeight: string
  stories: string
  layoutFeatures: string[]
  layoutOther: string
  exteriorWall: string
  wallSpacing: string
  drywallFinish: string
  floorJoist: string
  roofPitch: string
  foundationType: string
  windZone: string
  roofLoad: string
  constructionFeatures: string[]
  constructionOther: string
  exteriorSiding: string
  sidingColor: string
  roofMaterial: string
  roofColor: string
  skirting: string
  windowType: string
  exteriorFeatures: string[]
  exteriorOther: string
  cabinetConstruction: string
  cabinetColor: string
  countertopMaterial: string
  islandCabinetColor: string
  refrigerator: string
  rangeAppliance: string
  kitchenSink: string
  applianceBrand: string
  kitchenFeatures: string[]
  kitchenOther: string
  mainFlooring: string
  bedroomFlooring: string
  primaryShower: string
  primaryBathtub: string
  hardwareFinish: string
  interiorColor: string
  interiorFeatures: string[]
  interiorOther: string
  heatingCooling: string
  waterHeater: string
  wallInsulationR: string
  roofInsulationR: string
  floorInsulationR: string
  electricalService: string
  energyCertification: string
  utilityFeatures: string[]
  utilityOther: string
  address1: string
  city: string
  state: string
  zip: string
  county: string
  acreage: string
  parcelNumber: string
  zoning: string
  landStatus: string
  lotRentDollars: string
  waterSource: string
  sewerSeptic: string
  percTestStatus: string
  roadAccess: string
  siteFeatures: string[]
  siteOther: string
  communityName: string
  priceDollars: string
  priceScope: string
  depositDollars: string
  readyDate: string
  deliveryRadius: string
  negotiableLabel: string
  priceIncludes: string[]
  financingOptions: string[]
  enabledActions: string[]
  pricingNotes: string
  photoClassification: string
  matterportUrl: string
  videoUrl: string
  description: string
  attestRealPhotos: boolean
  attestPhotoAuth: boolean
  attestAccuracy: boolean
  attestAuthority: boolean
  attestTerms: boolean
}

export function emptyStudioForm(): ListingStudioForm {
  return {
    sellerRole: 'Home consultant / retailer',
    listingType: 'SALE',
    assetType: 'MULTI_SECTION_MANUFACTURED',
    condition: 'New',
    propertyScope: 'Home only',
    inventoryType: 'Available lot model',
    title: '',
    manufacturer: '',
    factoryName: '',
    model: '',
    modelNumber: '',
    yearBuilt: '',
    serialNumber: '',
    hudLabel: '',
    titleStatus: '',
    warrantyStatus: '',
    identityOther: '',
    beds: '',
    baths: '',
    sqft: '',
    widthFeet: '',
    lengthFeet: '',
    sections: '',
    ceilingHeight: '',
    stories: '',
    layoutFeatures: [],
    layoutOther: '',
    exteriorWall: '',
    wallSpacing: '',
    drywallFinish: '',
    floorJoist: '',
    roofPitch: '',
    foundationType: '',
    windZone: '',
    roofLoad: '',
    constructionFeatures: [],
    constructionOther: '',
    exteriorSiding: '',
    sidingColor: '',
    roofMaterial: '',
    roofColor: '',
    skirting: '',
    windowType: '',
    exteriorFeatures: [],
    exteriorOther: '',
    cabinetConstruction: '',
    cabinetColor: '',
    countertopMaterial: '',
    islandCabinetColor: '',
    refrigerator: '',
    rangeAppliance: '',
    kitchenSink: '',
    applianceBrand: '',
    kitchenFeatures: [],
    kitchenOther: '',
    mainFlooring: '',
    bedroomFlooring: '',
    primaryShower: '',
    primaryBathtub: '',
    hardwareFinish: '',
    interiorColor: '',
    interiorFeatures: [],
    interiorOther: '',
    heatingCooling: '',
    waterHeater: '',
    wallInsulationR: '',
    roofInsulationR: '',
    floorInsulationR: '',
    electricalService: '',
    energyCertification: '',
    utilityFeatures: [],
    utilityOther: '',
    address1: '',
    city: '',
    state: 'SC',
    zip: '',
    county: '',
    acreage: '',
    parcelNumber: '',
    zoning: '',
    landStatus: '',
    lotRentDollars: '',
    waterSource: '',
    sewerSeptic: '',
    percTestStatus: '',
    roadAccess: '',
    siteFeatures: [],
    siteOther: '',
    communityName: '',
    priceDollars: '',
    priceScope: '',
    depositDollars: '',
    readyDate: '',
    deliveryRadius: '',
    negotiableLabel: '',
    priceIncludes: [],
    financingOptions: [],
    enabledActions: ['Request information', 'Schedule tour'],
    pricingNotes: '',
    photoClassification: '',
    matterportUrl: '',
    videoUrl: '',
    description: '',
    attestRealPhotos: false,
    attestPhotoAuth: false,
    attestAccuracy: false,
    attestAuthority: false,
    attestTerms: false,
  }
}

function parseNum(s: string) {
  if (!s.trim()) return undefined
  const n = Number(s.replace(/,/g, ''))
  return Number.isFinite(n) ? n : undefined
}

function parseBeds(s: string) {
  if (!s) return undefined
  if (s.endsWith('+')) return Number(s.replace('+', '')) || undefined
  return parseNum(s)
}

export function listingToStudioForm(listing: any): ListingStudioForm {
  const d = listing.details ?? {}
  const base = emptyStudioForm()
  return {
    ...base,
    sellerRole: listing.sellerRole ?? base.sellerRole,
    listingType: listing.listingType ?? base.listingType,
    assetType: listing.assetType ?? base.assetType,
    condition: listing.condition ?? base.condition,
    propertyScope: listing.propertyScope ?? base.propertyScope,
    inventoryType: listing.inventoryType ?? base.inventoryType,
    title: listing.title ?? '',
    manufacturer: listing.manufacturer ?? '',
    factoryName: d.factoryName ?? '',
    model: listing.model ?? '',
    modelNumber: listing.modelNumber ?? '',
    yearBuilt: listing.yearBuilt != null ? String(listing.yearBuilt) : '',
    serialNumber: d.serialNumber ?? '',
    hudLabel: d.hudLabel ?? '',
    titleStatus: listing.titleStatus ?? '',
    warrantyStatus: listing.warrantyStatus ?? '',
    identityOther: d.identityOther ?? '',
    beds: listing.beds != null ? String(listing.beds) : '',
    baths: listing.baths != null ? String(listing.baths) : '',
    sqft: listing.sqft != null ? String(listing.sqft) : '',
    widthFeet: listing.widthFeet != null ? String(listing.widthFeet) : '',
    lengthFeet: listing.lengthFeet != null ? String(listing.lengthFeet) : '',
    sections: listing.sections ?? d.sections ?? '',
    ceilingHeight: listing.ceilingHeight ?? d.ceilingHeight ?? '',
    stories: listing.stories ?? d.stories ?? '',
    layoutFeatures: d.layoutFeatures ?? [],
    layoutOther: d.layoutOther ?? '',
    exteriorWall: d.exteriorWall ?? '',
    wallSpacing: d.wallSpacing ?? '',
    drywallFinish: d.drywallFinish ?? '',
    floorJoist: d.floorJoist ?? '',
    roofPitch: d.roofPitch ?? '',
    foundationType: d.foundationType ?? '',
    windZone: d.windZone ?? '',
    roofLoad: d.roofLoad ?? '',
    constructionFeatures: d.constructionFeatures ?? [],
    constructionOther: d.constructionOther ?? '',
    exteriorSiding: d.exteriorSiding ?? '',
    sidingColor: d.sidingColor ?? '',
    roofMaterial: d.roofMaterial ?? '',
    roofColor: d.roofColor ?? '',
    skirting: d.skirting ?? '',
    windowType: d.windowType ?? '',
    exteriorFeatures: d.exteriorFeatures ?? [],
    exteriorOther: d.exteriorOther ?? '',
    cabinetConstruction: d.cabinetConstruction ?? '',
    cabinetColor: d.cabinetColor ?? '',
    countertopMaterial: d.countertopMaterial ?? '',
    islandCabinetColor: d.islandCabinetColor ?? '',
    refrigerator: d.refrigerator ?? '',
    rangeAppliance: d.rangeAppliance ?? '',
    kitchenSink: d.kitchenSink ?? '',
    applianceBrand: d.applianceBrand ?? '',
    kitchenFeatures: d.kitchenFeatures ?? [],
    kitchenOther: d.kitchenOther ?? '',
    mainFlooring: d.mainFlooring ?? '',
    bedroomFlooring: d.bedroomFlooring ?? '',
    primaryShower: d.primaryShower ?? '',
    primaryBathtub: d.primaryBathtub ?? '',
    hardwareFinish: d.hardwareFinish ?? '',
    interiorColor: d.interiorColor ?? '',
    interiorFeatures: d.interiorFeatures ?? [],
    interiorOther: d.interiorOther ?? '',
    heatingCooling: d.heatingCooling ?? '',
    waterHeater: d.waterHeater ?? '',
    wallInsulationR: d.wallInsulationR ?? '',
    roofInsulationR: d.roofInsulationR ?? '',
    floorInsulationR: d.floorInsulationR ?? '',
    electricalService: d.electricalService ?? '',
    energyCertification: d.energyCertification ?? '',
    utilityFeatures: d.utilityFeatures ?? [],
    utilityOther: d.utilityOther ?? '',
    address1: listing.address1?.startsWith('Address pending') ? '' : (listing.address1 ?? ''),
    city: listing.city === 'Pending' ? '' : (listing.city ?? ''),
    state: listing.state === 'XX' ? '' : (listing.state ?? 'SC'),
    zip: listing.zip === '00000' ? '' : (listing.zip ?? ''),
    county: d.county ?? '',
    acreage: d.acreage ?? '',
    parcelNumber: d.parcelNumber ?? '',
    zoning: d.zoning ?? '',
    landStatus: d.landStatus ?? '',
    lotRentDollars: listing.lotRentCents != null ? String(listing.lotRentCents / 100) : '',
    waterSource: d.waterSource ?? '',
    sewerSeptic: d.sewerSeptic ?? '',
    percTestStatus: d.percTestStatus ?? '',
    roadAccess: d.roadAccess ?? '',
    siteFeatures: d.siteFeatures ?? [],
    siteOther: d.siteOther ?? '',
    communityName: listing.communityName ?? '',
    priceDollars: listing.priceCents != null ? String(listing.priceCents / 100) : '',
    priceScope: listing.priceScope ?? '',
    depositDollars: listing.depositCents != null ? String(listing.depositCents / 100) : '',
    readyDate: listing.readyDate ?? d.readyDate ?? '',
    deliveryRadius: d.deliveryRadius ?? '',
    negotiableLabel: listing.negotiable === true ? 'Yes' : listing.negotiable === false ? 'No' : '',
    priceIncludes: listing.priceIncludes ?? [],
    financingOptions: listing.financingOptions ?? [],
    enabledActions: listing.enabledActions ?? base.enabledActions,
    pricingNotes: d.pricingNotes ?? '',
    photoClassification: listing.photoClassification ?? '',
    matterportUrl: listing.matterportUrl ?? '',
    videoUrl: listing.videoUrl ?? '',
    description: listing.description ?? '',
    attestRealPhotos: !!d.attestRealPhotos,
    attestPhotoAuth: !!d.attestPhotoAuth,
    attestAccuracy: !!d.attestAccuracy,
    attestAuthority: !!d.attestAuthority,
    attestTerms: !!d.attestTerms,
  }
}

export function studioFormToApiPayload(form: ListingStudioForm, opts?: { geocode?: { lat: number; lng: number } }) {
  const negotiable =
    form.negotiableLabel === 'Yes' ? true : form.negotiableLabel === 'No' ? false : undefined

  const details = {
    factoryName: form.factoryName || undefined,
    serialNumber: form.serialNumber || undefined,
    hudLabel: form.hudLabel || undefined,
    identityOther: form.identityOther || undefined,
    layoutFeatures: form.layoutFeatures.length ? form.layoutFeatures : undefined,
    layoutOther: form.layoutOther || undefined,
    exteriorWall: form.exteriorWall || undefined,
    wallSpacing: form.wallSpacing || undefined,
    drywallFinish: form.drywallFinish || undefined,
    floorJoist: form.floorJoist || undefined,
    roofPitch: form.roofPitch || undefined,
    foundationType: form.foundationType || undefined,
    windZone: form.windZone || undefined,
    roofLoad: form.roofLoad || undefined,
    constructionFeatures: form.constructionFeatures.length ? form.constructionFeatures : undefined,
    constructionOther: form.constructionOther || undefined,
    exteriorSiding: form.exteriorSiding || undefined,
    sidingColor: form.sidingColor || undefined,
    roofMaterial: form.roofMaterial || undefined,
    roofColor: form.roofColor || undefined,
    skirting: form.skirting || undefined,
    windowType: form.windowType || undefined,
    exteriorFeatures: form.exteriorFeatures.length ? form.exteriorFeatures : undefined,
    exteriorOther: form.exteriorOther || undefined,
    cabinetConstruction: form.cabinetConstruction || undefined,
    cabinetColor: form.cabinetColor || undefined,
    countertopMaterial: form.countertopMaterial || undefined,
    islandCabinetColor: form.islandCabinetColor || undefined,
    refrigerator: form.refrigerator || undefined,
    rangeAppliance: form.rangeAppliance || undefined,
    kitchenSink: form.kitchenSink || undefined,
    applianceBrand: form.applianceBrand || undefined,
    kitchenFeatures: form.kitchenFeatures.length ? form.kitchenFeatures : undefined,
    kitchenOther: form.kitchenOther || undefined,
    mainFlooring: form.mainFlooring || undefined,
    bedroomFlooring: form.bedroomFlooring || undefined,
    primaryShower: form.primaryShower || undefined,
    primaryBathtub: form.primaryBathtub || undefined,
    hardwareFinish: form.hardwareFinish || undefined,
    interiorColor: form.interiorColor || undefined,
    interiorFeatures: form.interiorFeatures.length ? form.interiorFeatures : undefined,
    interiorOther: form.interiorOther || undefined,
    heatingCooling: form.heatingCooling || undefined,
    waterHeater: form.waterHeater || undefined,
    wallInsulationR: form.wallInsulationR || undefined,
    roofInsulationR: form.roofInsulationR || undefined,
    floorInsulationR: form.floorInsulationR || undefined,
    electricalService: form.electricalService || undefined,
    energyCertification: form.energyCertification || undefined,
    utilityFeatures: form.utilityFeatures.length ? form.utilityFeatures : undefined,
    utilityOther: form.utilityOther || undefined,
    county: form.county || undefined,
    acreage: form.acreage || undefined,
    parcelNumber: form.parcelNumber || undefined,
    zoning: form.zoning || undefined,
    landStatus: form.landStatus || undefined,
    waterSource: form.waterSource || undefined,
    sewerSeptic: form.sewerSeptic || undefined,
    percTestStatus: form.percTestStatus || undefined,
    roadAccess: form.roadAccess || undefined,
    siteFeatures: form.siteFeatures.length ? form.siteFeatures : undefined,
    siteOther: form.siteOther || undefined,
    deliveryRadius: form.deliveryRadius || undefined,
    readyDate: form.readyDate || undefined,
    pricingNotes: form.pricingNotes || undefined,
    attestRealPhotos: form.attestRealPhotos,
    attestPhotoAuth: form.attestPhotoAuth,
    attestAccuracy: form.attestAccuracy,
    attestAuthority: form.attestAuthority,
    attestTerms: form.attestTerms,
  }

  const priceCents = Math.round((parseNum(form.priceDollars) ?? 0) * 100)
  const depositCents = form.depositDollars
    ? Math.round(Number(form.depositDollars) * 100)
  : undefined

  return {
    title: form.title.trim(),
    description: form.description.trim() || undefined,
    listingType: form.listingType,
    assetType: form.assetType as any,
    sellerRole: form.sellerRole,
    condition: form.condition,
    propertyScope: form.propertyScope,
    inventoryType: form.inventoryType,
    manufacturer: form.manufacturer || undefined,
    model: form.model || undefined,
    modelNumber: form.modelNumber || undefined,
    yearBuilt: parseNum(form.yearBuilt),
    titleStatus: form.titleStatus || undefined,
    warrantyStatus: form.warrantyStatus || undefined,
    beds: parseBeds(form.beds),
    baths: parseNum(form.baths),
    sqft: parseNum(form.sqft),
    widthFeet: parseNum(form.widthFeet),
    lengthFeet: parseNum(form.lengthFeet),
    sections: form.sections || undefined,
    ceilingHeight: form.ceilingHeight || undefined,
    stories: form.stories || undefined,
    address1: form.address1.trim(),
    city: form.city.trim(),
    state: form.state.trim().toUpperCase(),
    zip: form.zip.trim(),
    lat: opts?.geocode?.lat,
    lng: opts?.geocode?.lng,
    communityName: form.communityName || undefined,
    lotRentCents: form.lotRentDollars ? Math.round(Number(form.lotRentDollars) * 100) : undefined,
    priceCents,
    priceScope: form.priceScope || undefined,
    depositCents,
    readyDate: form.readyDate || undefined,
    negotiable,
    photoClassification: form.photoClassification || undefined,
    matterportUrl: form.matterportUrl || undefined,
    videoUrl: form.videoUrl || undefined,
    financingOptions: form.financingOptions.length ? form.financingOptions : undefined,
    enabledActions: form.enabledActions.length ? form.enabledActions : undefined,
    priceIncludes: form.priceIncludes.length ? form.priceIncludes : undefined,
    details,
  }
}

/** Address/geo placeholders until the land & site step is saved. */
export function draftListingAddressFields(form: ListingStudioForm) {
  const hasAddress =
    form.address1.trim() && form.city.trim() && form.state.trim() && form.zip.trim()
  if (hasAddress) {
    return {
      address1: form.address1.trim(),
      city: form.city.trim(),
      state: form.state.trim().toUpperCase(),
      zip: form.zip.trim(),
      lat: 0,
      lng: 0,
    }
  }
  return {
    address1: 'Address pending',
    city: 'Pending',
    state: 'XX',
    zip: '00000',
    lat: 0,
    lng: 0,
  }
}

export function validateStudioStep(step: StudioStepId, form: ListingStudioForm): string | null {
  if (step === 'identity' && !form.title.trim()) {
    return 'Listing title is required.'
  }
  if (step === 'site') {
    if (!form.address1.trim() || !form.city.trim() || !form.state.trim() || !form.zip.trim()) {
      return 'Complete the property address before continuing.'
    }
  }
  if (step === 'pricing') {
    if (!form.priceDollars.trim() || Number(form.priceDollars.replace(/,/g, '')) <= 0) {
      return 'Enter a valid asking price.'
    }
  }
  if (step === 'media') {
    if (!form.description.trim()) return 'Listing description is required.'
    if (!form.attestRealPhotos || !form.attestPhotoAuth) {
      return 'Confirm photo attestations before continuing.'
    }
  }
  if (step === 'review') {
    if (!form.attestAccuracy || !form.attestAuthority || !form.attestTerms) {
      return 'Please confirm all three declarations before submitting.'
    }
  }
  return null
}