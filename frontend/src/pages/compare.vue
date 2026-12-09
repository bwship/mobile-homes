<template>
  <div class="prefab-wrap">
    <div class="mb-6 flex flex-wrap items-end justify-between gap-3">
      <div>
        <p class="prefab-eyebrow">Saved homes</p>
        <h1 class="mt-2 text-3xl font-bold tracking-tight">Compare saved homes</h1>
      </div>
      <router-link
        to="/favorites"
        class="inline-flex h-10 items-center justify-center rounded-lg border border-border bg-card px-4 text-sm font-semibold text-primary hover:bg-muted"
      >
        ← Back to favorites
      </router-link>
    </div>

    <div v-if="!userStore.user" class="rounded-xl border border-border bg-card p-8 text-center">
      <p class="mb-4 text-muted-foreground">Log in to compare saved homes.</p>
      <router-link to="/login">
        <Button>Log In</Button>
      </router-link>
    </div>
    <div v-else-if="loading" class="text-muted-foreground">Loading…</div>
    <div v-else-if="listings.length === 0" class="rounded-xl border border-border bg-card p-8 text-center text-muted-foreground">
      Save at least one home to compare.
      <div class="mt-4">
        <router-link to="/search">
          <Button variant="outline">Browse homes</Button>
        </router-link>
      </div>
    </div>
    <div v-else class="overflow-x-auto rounded-xl border border-border bg-card">
      <table class="w-full min-w-[640px] border-collapse text-left text-sm">
        <thead>
          <tr class="bg-muted/60 text-xs uppercase tracking-wide text-muted-foreground">
            <th class="px-4 py-3 font-semibold">Field</th>
            <th
              v-for="listing in listings"
              :key="listing._id"
              class="px-4 py-3 font-semibold"
            >
              <router-link :to="`/listings/${listing._id}`" class="text-primary hover:underline">
                {{ listing.title }}
              </router-link>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="row in rows" :key="row.label" class="border-t border-border">
            <th class="whitespace-nowrap px-4 py-3 text-left font-semibold text-muted-foreground">
              {{ row.label }}
            </th>
            <td v-for="listing in listings" :key="listing._id + row.label" class="whitespace-nowrap px-4 py-3">
              {{ row.value(listing) }}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref, watch } from 'vue'
import { convex } from '@/lib/convex'
import { api } from '@/lib/convex-generated'
import { useUserStore } from '@/stores/user'
import { formatListingPrice, bedsBathsLabel, fullAddress } from '@/lib/listingFormat'
import Button from '@/components/ui/Button.vue'

const userStore = useUserStore()
const listings = ref<any[]>([])
const loading = ref(true)

const rows = [
  { label: 'Price', value: (l: any) => formatListingPrice(l.priceCents, l.listingType) },
  { label: 'Beds / baths', value: (l: any) => bedsBathsLabel(l.beds, l.baths) },
  { label: 'Sq ft', value: (l: any) => (l.sqft ? l.sqft.toLocaleString() : '—') },
  { label: 'Location', value: (l: any) => `${l.city}, ${l.state}` },
  { label: 'Address', value: (l: any) => fullAddress(l) },
  { label: 'Year', value: (l: any) => l.yearBuilt ?? '—' },
  { label: 'Manufacturer', value: (l: any) => [l.manufacturer, l.model].filter(Boolean).join(' ') || '—' },
  { label: 'Type', value: (l: any) => (l.listingType === 'RENT' ? 'For rent' : 'For sale') },
]

async function load() {
  if (!userStore.user?.email) {
    listings.value = []
    loading.value = false
    return
  }
  loading.value = true
  try {
    listings.value = (await convex.query(api.favorites.getUserFavorites, {
      userEmail: userStore.user.email,
    })) as any[]
  } finally {
    loading.value = false
  }
}

onMounted(load)
watch(() => userStore.user?.email, load)
</script>
