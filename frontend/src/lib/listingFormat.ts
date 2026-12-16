import { formatCents } from './utils'

export function formatListingPrice(cents: number, listingType: 'SALE' | 'RENT' | 'RENT_TO_OWN') {
  const amount = `$${formatCents(cents)}`
  if (listingType === 'RENT') return `${amount}/mo`
  if (listingType === 'RENT_TO_OWN') return `${amount} · rent-to-own`
  return amount
}

export function formatLotRent(cents?: number | null) {
  if (cents == null) return null
  return `$${formatCents(cents)}/mo lot rent`
}

export function bedsBathsLabel(beds?: number | null, baths?: number | null) {
  const parts: string[] = []
  if (beds != null) parts.push(`${beds} bd`)
  if (baths != null) parts.push(`${baths} ba`)
  return parts.join(' · ')
}

function isPlaceholderAddressPart(
  value: string | null | undefined,
  field: 'address1' | 'city' | 'state' | 'zip',
): boolean {
  const v = (value ?? '').trim()
  if (!v) return true
  const lower = v.toLowerCase()
  if (field === 'address1' && lower === 'address pending') return true
  if (field === 'city' && lower === 'pending') return true
  if (field === 'state' && lower === 'xx') return true
  if (field === 'zip' && (lower === '00000' || lower === '0')) return true
  return false
}

/** Omit draft placeholders and blank fields; returns null when nothing real to show. */
export function formatListingLocation(listing: {
  address1?: string | null
  city?: string | null
  state?: string | null
  zip?: string | null
}): string | null {
  const address1 = isPlaceholderAddressPart(listing.address1, 'address1')
    ? ''
    : (listing.address1 ?? '').trim()
  const city = isPlaceholderAddressPart(listing.city, 'city') ? '' : (listing.city ?? '').trim()
  const state = isPlaceholderAddressPart(listing.state, 'state') ? '' : (listing.state ?? '').trim()
  const zip = isPlaceholderAddressPart(listing.zip, 'zip') ? '' : (listing.zip ?? '').trim()

  const cityStateZip = [city, [state, zip].filter(Boolean).join(' ')].filter(Boolean).join(', ')
  const parts = [address1, cityStateZip].filter(Boolean)
  return parts.length ? parts.join(', ') : null
}

export function formatCityState(listing: {
  city?: string | null
  state?: string | null
}): string | null {
  const city = isPlaceholderAddressPart(listing.city, 'city') ? '' : (listing.city ?? '').trim()
  const state = isPlaceholderAddressPart(listing.state, 'state') ? '' : (listing.state ?? '').trim()
  if (city && state) return `${city}, ${state}`
  if (city) return city
  if (state) return state
  return null
}

export function fullAddress(listing: {
  address1?: string | null
  city?: string | null
  state?: string | null
  zip?: string | null
}) {
  return formatListingLocation(listing) ?? ''
}

export const US_STATES = [
  'AL', 'AK', 'AZ', 'AR', 'CA', 'CO', 'CT', 'DE', 'FL', 'GA',
  'HI', 'ID', 'IL', 'IN', 'IA', 'KS', 'KY', 'LA', 'ME', 'MD',
  'MA', 'MI', 'MN', 'MS', 'MO', 'MT', 'NE', 'NV', 'NH', 'NJ',
  'NM', 'NY', 'NC', 'ND', 'OH', 'OK', 'OR', 'PA', 'RI', 'SC',
  'SD', 'TN', 'TX', 'UT', 'VT', 'VA', 'WA', 'WV', 'WI', 'WY',
]
