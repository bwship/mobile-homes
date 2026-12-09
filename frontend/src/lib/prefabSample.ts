/** Sample / seed data from the PrefabIQ design reference. Preview only. */

export const samplePros = [
  ['Jordan David', 'Home consultants', 'Oakwood Homes of Moncks Corner', 'Land-home packages', 'Moncks Corner|Berkeley County|29461|SC', 24, 4.9, 108],
  ['Alex Morgan', 'Home consultants', 'Sample housing center', 'Modular homes', 'Moncks Corner|Berkeley County|29461|SC', 42, 4.8, 84],
  ['Taylor Brooks', 'Home consultants', 'Sample housing center', 'Land-home packages', 'Summerville|Dorchester County|29483|SC', 60, 4.9, 62],
  ['Sample retail center', 'Retailers', 'Demo business', 'Delivery', 'Moncks Corner|Berkeley County|29461|SC', 30, 4.8, 120],
  ['Morgan Davis', 'Lenders', 'Demo lending group', 'VA', 'SC|Moncks Corner|Berkeley County|29461', 35, 4.9, 120],
  ['Casey Wilson', 'Insurance agents', 'Demo insurance group', 'Older homes', 'SC|Moncks Corner|Berkeley County|29461', 20, 4.8, 92],
  ['Alex Parker', 'Real estate agents', 'Demo realty group', 'Land sales', 'SC|Moncks Corner|Berkeley County|29461', 30, 4.9, 54],
  ['Sample site services', 'Contractors', 'Demo contractor', 'Septic', 'Moncks Corner|Berkeley County|29461|SC', 45, 4.9, 76],
  ['Sample community', 'Communities', 'Demo community', 'Lot rentals', 'Moncks Corner|Berkeley County|29461|SC', 60, 4.8, 40],
  ['Sample transport', 'Transporters', 'Demo transport company', 'Relocation', 'SC|Moncks Corner|Berkeley County|29461', 45, 4.9, 95],
] as const

export const proCategories: Record<string, string[]> = {
  'Home consultants': ['Land-home packages', 'Modular homes'],
  Retailers: ['Delivery', 'Custom orders'],
  Lenders: ['VA', 'FHA', 'Chattel', 'USDA'],
  'Insurance agents': ['Older homes', 'Manufactured home coverage'],
  'Real estate agents': ['Land sales', 'Land-home'],
  Contractors: ['Septic', 'Grading', 'Installation'],
  'Manufacturers / Builders': ['Manufactured', 'Modular'],
  Communities: ['Lot rentals', 'Available homes'],
  Transporters: ['Relocation', 'Multi-section transport'],
}

export const factories: Array<[string, string, string, string]> = [
  ['Clayton Oxford', 'Oxford', 'NC', 'Clayton'],
  ['Clayton Rockwell', 'Rockwell', 'NC', 'Clayton'],
  ['Clayton Richfield', 'Richfield', 'NC', 'Clayton'],
  ['Clayton Nashville', 'Nashville', 'NC', 'Clayton'],
  ['Clayton Waycross', 'Waycross', 'GA', 'Clayton'],
  ['Clayton Maynardville', 'Maynardville', 'TN', 'Clayton'],
  ['Fleetwood', 'Douglas', 'GA', 'Cavco'],
  ['Destiny', 'Moultrie', 'GA', 'Cavco'],
  ['Palm Harbor', 'Plant City', 'FL', 'Cavco'],
  ['Champion Lake City', 'Lake City', 'FL', 'Champion'],
  ['Champion Laurinburg', 'Laurinburg', 'NC', 'Champion'],
  ['Skyline Ocala', 'Ocala', 'FL', 'Champion'],
  ['Sunshine Homes', 'Red Bay', 'AL', 'Other / ownership pending'],
  ['Legacy Housing', 'Eatonton', 'GA', 'Other / ownership pending'],
  ['BiltWise Structures', 'Greenwood', 'SC', 'Other / ownership pending'],
  ['Nobility Homes', 'Ocala', 'FL', 'Other / ownership pending'],
]

export const individualPlans: Record<string, Array<[string, number, string, number, number]>> = {
  'Home consultant': [
    ['Basic', 0, 'Organic visibility', 0, 0],
    ['Professional+', 9.99, 'Career tools only', 0, 0],
    ['Professional+ Local', 24.99, 'Up to 5 counties', 5000, 1],
    ['Professional+ Statewide', 59.99, '1 eligible state', 20000, 3],
  ],
  'Insurance agent': [
    ['Basic', 0, 'Organic visibility', 0, 0],
    ['Professional+', 9.99, 'Career tools only', 0, 0],
    ['Professional+ Local', 24.99, 'Up to 5 counties', 5000, 1],
    ['Professional+ Statewide', 59.99, '1 eligible state', 20000, 3],
  ],
  'Loan officer': [
    ['Basic', 0, 'Organic visibility', 0, 0],
    ['Professional+', 9.99, 'Career tools only', 0, 0],
    ['Professional+ Statewide', 59.99, '1 eligible state', 20000, 3],
    ['Professional+ Multi-State', 99.99, 'Up to 3 eligible states', 50000, 5],
  ],
  Realtor: [
    ['Basic', 0, 'Organic visibility', 0, 0],
    ['Professional+', 9.99, 'Career tools only', 0, 0],
    ['Professional+ Local', 24.99, 'Up to 5 counties', 5000, 1],
    ['Professional+ Statewide', 59.99, '1 eligible state', 20000, 3],
  ],
  Contractor: [
    ['Basic', 0, 'Organic visibility', 0, 0],
    ['Professional+', 9.99, 'Career tools only', 0, 0],
    ['Professional+ Local', 19.99, 'Up to 5 counties', 5000, 1],
    ['Professional+ Extended', 39.99, 'Up to 15 counties', 15000, 3],
  ],
}

export function money(n: number) {
  return `$${n.toLocaleString('en-US', { maximumFractionDigits: 2 })}`
}
