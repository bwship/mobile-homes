<template>
  <div class="px-4 pb-24 pt-3">
    <div class="m-hero">
      <small class="text-[11px] font-semibold uppercase tracking-wider text-primary-foreground/70">
        Factory-built. Data-driven.
      </small>
      <h1 class="mt-2 text-[26px] font-extrabold leading-tight tracking-tight text-primary-foreground">
        Find a place<br />to call home.
      </h1>
      <p class="mt-2">Manufactured homes, modular homes and everything in between.</p>
      <form class="m-search mt-3 !border-white/20 !bg-white/95 !text-foreground" @submit.prevent="runSearch">
        <svg class="h-4 w-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <circle cx="10" cy="10" r="6" />
          <path stroke-linecap="round" d="m15 15 6 6" />
        </svg>
        <input v-model="filters.query" placeholder="City, ZIP or describe your dream home" />
        <button type="submit" class="text-primary font-bold" aria-label="Search">›</button>
      </form>
      <button type="button" class="mt-2 text-xs font-semibold text-[#a7e5d8]" @click="runSearch">
        ✧ Try intelligent search
      </button>
    </div>

    <div class="flex gap-1.5 overflow-x-auto pb-1 scrollbar-hide">
      <button
        v-for="c in chipOptions"
        :key="c"
        type="button"
        class="m-chip"
        :class="chip === c && 'm-chip-active'"
        @click="chip = c"
      >
        {{ c }}
      </button>
    </div>

    <div class="mt-3 flex items-center justify-between gap-2">
      <div>
        <strong class="text-sm">Explore homes</strong>
        <p class="text-xs text-muted-foreground">
          {{ loading ? 'Loading…' : `${filteredListings.length} listing${filteredListings.length === 1 ? '' : 's'}` }}
        </p>
      </div>
      <div class="flex gap-1">
        <button type="button" class="text-xs font-semibold text-primary" @click="filterOpen = !filterOpen">
          Filters
        </button>
        <button type="button" class="text-xs font-semibold text-primary" @click="mode = mode === 'list' ? 'map' : 'list'">
          {{ mode === 'list' ? 'Map' : 'List' }}
        </button>
      </div>
    </div>

    <div v-if="filterOpen" class="m-panel mt-3 p-3">
      <label class="block text-xs font-semibold">Maximum price ($)</label>
      <input v-model="filters.maxPrice" type="number" class="mt-1 w-full rounded-md border border-border px-3 py-2 text-sm" />
      <label class="mt-3 block text-xs font-semibold">Minimum bedrooms</label>
      <select v-model="minBeds" class="mt-1 w-full rounded-md border border-border px-3 py-2 text-sm">
        <option value="">Any</option>
        <option v-for="b in [2, 3, 4, 5]" :key="b" :value="String(b)">{{ b }}+</option>
      </select>
      <label class="mt-3 block text-xs font-semibold">State</label>
      <select v-model="filters.state" class="mt-1 w-full rounded-md border border-border px-3 py-2 text-sm">
        <option value="">Any</option>
        <option v-for="st in US_STATES" :key="st" :value="st">{{ st }}</option>
      </select>
      <button type="button" class="m-btn-primary mt-3" @click="applyInlineFilters">Apply filters</button>
    </div>

    <div v-if="mode === 'map'" class="relative mt-3 h-[340px] overflow-hidden rounded-xl">
      <ListingMap class="h-full" :listings="filteredListings" @select="goListing" />
    </div>

    <div v-else class="mt-2 space-y-3">
      <ListingCard
        v-for="listing in filteredListings"
        :key="listing._id"
        :listing="listing"
        variant="mobile"
        show-favorite
        :favorited="favoriteIds.has(listing._id)"
        @favorite-change="onFavoriteChange"
      />
      <div v-if="!loading && !filteredListings.length" class="py-12 text-center text-sm text-muted-foreground">
        No matches. Try another filter.
      </div>
    </div>

    <h2 class="mt-8 text-lg font-bold">Everything you need to come home</h2>
    <div class="mt-3">
      <ProCategoryTiles />
    </div>

    <div class="m-notice mt-6">
      <strong class="text-foreground">Customers first</strong>
      <h2 class="mt-2 text-base font-bold text-foreground">One industry. One platform.</h2>
      <p class="mt-1">From finding your home to financing, installation and ownership.</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { convex } from '@/lib/convex'
import { api } from '@/lib/convex-generated'
import { US_STATES } from '@/lib/listingFormat'
import { useUserStore } from '@/stores/user'
import ListingCard from '@/components/listings/ListingCard.vue'
import ListingMap from '@/components/listings/ListingMap.vue'
import ProCategoryTiles from '@/components/mobile/ProCategoryTiles.vue'

const route = useRoute()
const router = useRouter()
const userStore = useUserStore()

const chipOptions = ['All homes', 'Manufactured', 'Modular', 'Land', 'Home & land']
const chip = ref('All homes')
const mode = ref<'list' | 'map'>('list')
const filterOpen = ref(false)
const loading = ref(true)
const listings = ref<any[]>([])
const favoriteIds = ref(new Set<string>())
const minBeds = ref('')

const filters = reactive({
  query: (route.query.q as string) ?? '',
  state: (route.query.state as string) ?? '',
  maxPrice: (route.query.max as string) ?? '',
  assetType: (route.query.asset as string) ?? '',
})

const manufacturedTypes = new Set([
  'MOBILE_HOME',
  'TINY_HOUSE',
  'SINGLE_SECTION_MANUFACTURED',
  'MULTI_SECTION_MANUFACTURED',
])

const filteredListings = computed(() => {
  let rows = [...listings.value]
  if (chip.value === 'Manufactured') {
    rows = rows.filter((l) => manufacturedTypes.has(l.assetType ?? 'MOBILE_HOME'))
  } else if (chip.value === 'Modular') {
    rows = rows.filter((l) => l.assetType === 'MODULAR')
  } else if (chip.value === 'Land') {
    rows = rows.filter((l) => l.assetType === 'VACANT_LAND')
  } else if (chip.value === 'Home & land') {
    rows = rows.filter((l) => l.propertyScope === 'Home & land')
  }
  if (minBeds.value) {
    const b = Number(minBeds.value)
    rows = rows.filter((l) => (l.beds ?? 0) >= b)
  }
  return rows
})

async function loadFavoriteIds() {
  if (!userStore.user?.email) {
    favoriteIds.value = new Set()
    return
  }
  const rows = (await convex.query(api.favorites.getUserFavorites, {
    userEmail: userStore.user.email,
  })) as any[]
  favoriteIds.value = new Set(rows.map((r) => r._id))
}

async function loadListings() {
  loading.value = true
  try {
    const asset = filters.assetType || undefined
    listings.value = (await convex.query(api.listings.getPublicListings, {
      query: filters.query || undefined,
      state: filters.state || undefined,
      maxPrice: filters.maxPrice ? Math.round(Number(filters.maxPrice) * 100) : undefined,
      assetType: asset as any,
      limit: 200,
    })) as any[]
  } finally {
    loading.value = false
  }
}

function syncQueryToRoute() {
  const q: Record<string, string> = {}
  if (filters.query) q.q = filters.query
  if (filters.state) q.state = filters.state
  if (filters.maxPrice) q.max = filters.maxPrice
  if (filters.assetType) q.asset = filters.assetType
  void router.replace({ path: '/search', query: q })
}

async function runSearch() {
  syncQueryToRoute()
  await loadListings()
}

function applyInlineFilters() {
  filterOpen.value = false
  void runSearch()
}

function goListing(id: string) {
  void router.push(`/listings/${id}`)
}

function onFavoriteChange({ listingId, favorited }: { listingId: string; favorited: boolean }) {
  const next = new Set(favoriteIds.value)
  if (favorited) next.add(listingId)
  else next.delete(listingId)
  favoriteIds.value = next
}

onMounted(async () => {
  await Promise.all([loadListings(), loadFavoriteIds()])
})

watch(
  () => route.query.q,
  (q) => {
    if (typeof q === 'string' && q !== filters.query) {
      filters.query = q
      void loadListings()
    }
  },
)
</script>