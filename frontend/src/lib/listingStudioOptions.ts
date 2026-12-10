export const STUDIO_STEPS = [
  { id: 'type', title: 'Listing type', description: 'Tell us what you are selling and how it is available.' },
  { id: 'identity', title: 'Home identity', description: 'Connect your home to its manufacturer and model records.' },
  { id: 'layout', title: 'Dimensions & layout', description: 'Give buyers the details they need to compare floor plans.' },
  { id: 'construction', title: 'Construction', description: 'Capture the structural specifications that matter.' },
  { id: 'exterior', title: 'Exterior', description: 'Describe the outside of the home and its finishes.' },
  { id: 'kitchen', title: 'Kitchen & appliances', description: 'Help customers discover the kitchen they want.' },
  { id: 'interior', title: 'Interior & bathrooms', description: 'Capture finishes, decor and interior features.' },
  { id: 'utilities', title: 'Utilities & efficiency', description: 'Document comfort, efficiency and utility systems.' },
  { id: 'site', title: 'Land & site details', description: 'Tell buyers where the home is and what land is included.' },
  { id: 'pricing', title: 'Pricing & availability', description: 'Make pricing transparent and set up customer inquiries.' },
  { id: 'media', title: 'Photos & documents', description: 'Show customers the real home with accurate media.' },
  { id: 'review', title: 'Review & publish', description: 'Confirm the information before sending it for review.' },
] as const

export type StudioStepId = (typeof STUDIO_STEPS)[number]['id']

export const SELLER_ROLE_TILES = [
  { value: 'Home consultant / retailer', description: 'Authorized retail inventory' },
  { value: 'Private homeowner', description: 'Sell your own home' },
  { value: 'Realtor', description: 'Authorized property listing' },
  { value: 'Investor / community', description: 'Investment or community inventory' },
  { value: 'Manufacturer', description: 'Actual available factory inventory' },
]

export const TRANSACTION_OPTIONS = [
  { value: 'SALE', label: 'For sale' },
  { value: 'RENT', label: 'For rent' },
  { value: 'RENT_TO_OWN', label: 'Rent to own' },
] as const

export const PROPERTY_TYPE_TILES = [
  { value: 'SINGLE_SECTION_MANUFACTURED', label: 'Single-section manufactured', description: 'HUD-code single section' },
  { value: 'MULTI_SECTION_MANUFACTURED', label: 'Multi-section manufactured', description: 'HUD-code multi-section' },
  { value: 'MODULAR', label: 'Modular', description: 'State-approved modular construction' },
  { value: 'PARK_MODEL', label: 'Park model / tiny home', description: 'Specialty housing' },
  { value: 'VACANT_LAND', label: 'Vacant land', description: 'Land without a home' },
  { value: 'MOBILE_HOME', label: 'Mobile home (legacy)', description: 'Standard manufactured' },
  { value: 'TINY_HOUSE', label: 'Tiny house', description: 'Compact living' },
]

export const CONDITION_OPTIONS = ['New', 'Pre-owned', 'Refurbished', 'Repossessed']
export const PROPERTY_SCOPE_OPTIONS = ['Home only', 'Home & land', 'Home on leased land', 'Land only']
export const INVENTORY_TYPE_OPTIONS = [
  'Available lot model',
  'Available resale',
  'Available factory inventory',
  'Custom order / representative model',
]

export const TITLE_STATUS_OPTIONS = [
  'Personal property title',
  'Retired title / real property',
  'Manufacturer certificate of origin',
  'Not applicable',
  'Unknown',
]
export const WARRANTY_STATUS_OPTIONS = [
  'New manufacturer warranty',
  'Remaining warranty',
  'As-is',
  'Other',
  'Unknown',
]

export const BED_OPTIONS = ['1', '2', '3', '4', '5', '6+']
export const BATH_OPTIONS = ['1', '1.5', '2', '2.5', '3', '3.5', '4+']
export const SECTION_OPTIONS = ['1', '2', '3', '4+']
export const CEILING_OPTIONS = ['8 ft', '9 ft', '10 ft', 'Vaulted', 'Other']
export const STORY_OPTIONS = ['1', '2', 'Other']

export const LAYOUT_FEATURES = [
  'Open concept', 'Split bedrooms', 'Flex room', 'Office', 'Den', 'Living room', 'Family room',
  'Dining room', 'Utility room', 'Mudroom', 'Walk-in pantry', 'In-law suite', 'Primary retreat',
]

export const CONSTRUCTION_FEATURES = [
  'Engineered trusses', 'OSB sheathing', 'House wrap', 'Finished drywall', 'Crown molding',
  'Energy-efficient windows', 'Permanent foundation eligible',
]

export const EXTERIOR_FEATURES = [
  'Covered front porch', 'Rear porch', 'Wraparound porch', 'Dormer', 'Board & batten',
  'Exterior shutters', 'Black windows', 'Exterior lighting', 'Deck', 'Garage', 'Carport', 'Exterior storage',
]

export const KITCHEN_FEATURES = [
  'Kitchen island', 'Walk-in pantry', 'Soft-close cabinets', 'Pot & pan drawers', 'Built-in microwave',
  'Dishwasher', 'Range hood', 'Coffee bar', 'Tile backsplash', 'Under-cabinet lighting', 'Pendant lights', 'Breakfast bar',
]

export const INTERIOR_FEATURES = [
  'Double vanity', 'Walk-in closets', 'Electric fireplace', 'Gas fireplace', 'Built-in bookshelves',
  'Tray ceilings', 'Exposed beams', 'Crown molding', 'Recessed lighting', 'Ceiling fans',
  'Utility sink', 'Coat rack & bench', 'Accessibility features',
]

export const UTILITY_FEATURES = [
  'Low-E windows', 'Smart thermostat', 'LED lighting', 'Whole-house ventilation',
  'Solar ready', 'EV ready', 'Washer / dryer hookups', 'Utility sink',
]

export const SITE_FEATURES = [
  'Cleared land', 'Dirt pad', 'Driveway', 'Electric service', 'Water connection', 'Septic installed',
  'Survey available', 'Existing permits', 'Flood zone information available',
]

export const PRICE_INCLUDES_OPTIONS = [
  'Delivery', 'Setup', 'Footers / foundation', 'Tie-downs', 'Building permit', 'HVAC', 'Skirting', 'Steps',
  'Dirt pad', 'Grading', 'Electrical connection', 'Plumbing trenching', 'Termite treatment', 'Inspections', 'Land',
]

export const FINANCING_OPTIONS = [
  'Cash', 'Home-only / chattel', 'FHA', 'VA', 'USDA', 'Conventional', 'Land-home financing',
]

export const ENABLED_ACTIONS_OPTIONS = [
  'Request information', 'Request quote', 'Schedule tour', 'Make an offer', 'Request deposit instructions',
]

export const PHOTO_CLASSIFICATION_OPTIONS = [
  'Actual available home',
  'Representative photos of actual built model',
]

export const PRICE_SCOPE_OPTIONS = [
  'Home only', 'Home with delivery & setup', 'Complete land-home package', 'Land only', 'Other',
]

export const NEGOTIABLE_OPTIONS = ['Yes', 'No', 'Contact seller']

export function assetTypeLabel(value?: string | null) {
  const row = PROPERTY_TYPE_TILES.find((t) => t.value === value)
  return row?.label ?? value ?? ''
}

export function transactionLabel(value?: string | null) {
  return TRANSACTION_OPTIONS.find((t) => t.value === value)?.label ?? value ?? ''
}