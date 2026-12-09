export type FlatItem = {
  id: string
  label: string
  to: string
}

/** PrefabIQ public nav — flat links matching the design reference. */
export const primaryNavItems: FlatItem[] = [
  { id: 'explore', label: 'Explore', to: '/search' },
  { id: 'sell', label: 'Sell', to: '/sell' },
  { id: 'pros', label: 'Find a Pro', to: '/pros' },
  { id: 'insights', label: 'Insights', to: '/news' },
  { id: 'assetiq', label: 'AssetIQ', to: '/assetiq' },
  { id: 'advertise', label: 'Advertise', to: '/advertise' },
  { id: 'pricing', label: 'Pricing', to: '/pricing' },
]
