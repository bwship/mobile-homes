<template>
  <MobileExplore v-if="isMobile" />
  <div v-else class="relative flex min-h-[calc(100dvh-3.5rem)] flex-col">
    <div class="shrink-0 border-b border-border/60 bg-background px-4 py-4 md:px-6">
      <form class="mx-auto flex w-full max-w-5xl flex-col gap-3 sm:flex-row sm:items-stretch" @submit.prevent="runSearch">
        <div class="search-gradient-border min-w-0 flex-1 rounded-xl p-[1.5px]">
          <div class="flex h-12 items-center gap-2 rounded-[10px] bg-background px-3">
            <svg class="h-4 w-4 shrink-0 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-4.35-4.35M11 18a7 7 0 100-14 7 7 0 000 14z" />
            </svg>
            <input
              v-model="filters.query"
              type="search"
              placeholder="Search homes, cities, ZIP…"
              class="h-full min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
            />
          </div>
        </div>
        <Button type="submit" class="h-12 shrink-0 px-6 sm:w-28" :loading="loading" loading-text="…">
          Search
        </Button>
      </form>

      <div class="mx-auto mt-3 flex w-full max-w-5xl items-center justify-between gap-3">
        <div class="inline-flex items-center gap-1 rounded-lg border border-border/60 bg-muted/30 p-0.5">
          <button
            type="button"
            class="inline-flex h-8 w-8 items-center justify-center rounded-md transition-colors"
            :class="view === 'card' ? 'bg-primary text-white' : 'text-muted-foreground hover:text-foreground'"
            aria-label="Card view"
            @click="view = 'card'"
          >
            <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M4 5h7v7H4zM13 5h7v7h-7zM4 14h7v5H4zM13 14h7v5h-7z" />
            </svg>
          </button>
          <button
            type="button"
            class="inline-flex h-8 w-8 items-center justify-center rounded-md transition-colors"
            :class="view === 'table' ? 'bg-primary text-white' : 'text-muted-foreground hover:text-foreground'"
            aria-label="Table view"
            @click="view = 'table'"
          >
            <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 10h16M4 14h16M4 18h16" />
            </svg>
          </button>
          <button
            type="button"
            class="inline-flex h-8 w-8 items-center justify-center rounded-md transition-colors"
            :class="view === 'map' ? 'bg-primary text-white' : 'text-muted-foreground hover:text-foreground'"
            aria-label="Map view"
            @click="view = 'map'"
          >
            <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
              <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
            </svg>
          </button>
        </div>

        <div class="flex items-center gap-3">
          <p class="hidden text-xs text-muted-foreground sm:block">
            {{ loading ? 'Searching…' : `${listings.length} home${listings.length === 1 ? '' : 's'}` }}
          </p>
          <label class="inline-flex h-8 items-center gap-1.5 rounded-md border border-border/60 pl-2.5 pr-1 text-xs font-semibold">
            <span class="hidden text-muted-foreground sm:inline">Sort</span>
            <select
              v-model="sort"
              class="h-full cursor-pointer bg-transparent pr-1 text-xs font-semibold text-foreground outline-none"
              aria-label="Sort listings"
            >
              <option v-for="opt in sortOptions" :key="opt.value" :value="opt.value">{{ opt.label }}</option>
            </select>
          </label>
          <button
            type="button"
            class="inline-flex h-8 items-center gap-1.5 rounded-md border border-border/60 px-3 text-xs font-semibold transition-colors hover:bg-muted"
            :class="filtersOpen && 'border-primary bg-primary/10 text-primary'"
            @click="filtersOpen = !filtersOpen"
          >
            <svg class="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
            </svg>
            Filters
            <span
              v-if="activeFilterCount > 0"
              class="ml-0.5 inline-flex h-4 min-w-[1rem] items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-white"
            >
              {{ activeFilterCount }}
            </span>
          </button>
        </div>
      </div>
    </div>

    <div class="relative min-h-0 flex-1">
      <div v-show="view === 'map'" class="absolute inset-0 flex">
        <aside
          class="flex shrink-0 flex-col border-r border-border bg-card transition-[width] duration-200 ease-out"
          :class="mapListOpen ? 'w-[min(100%,380px)]' : 'w-11'"
        >
          <div
            class="flex shrink-0 items-start gap-2 border-b border-border"
            :class="mapListOpen ? 'px-4 py-3' : 'justify-center px-1 py-3'"
          >
            <div v-if="mapListOpen" class="min-w-0 flex-1">
              <p class="text-sm font-semibold text-foreground">
                {{ loading ? 'Loading…' : `${sortedListings.length} home${sortedListings.length === 1 ? '' : 's'}` }}
              </p>
              <p class="mt-0.5 text-xs text-muted-foreground">Select a home to highlight on the map</p>
            </div>
            <button
              type="button"
              class="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-border text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              :aria-label="mapListOpen ? 'Hide listing list' : 'Show listing list'"
              :aria-expanded="mapListOpen"
              @click="mapListOpen = !mapListOpen"
            >
              <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <rect x="3" y="4" width="7" height="16" rx="1" />
                <rect x="14" y="4" width="7" height="16" rx="1" />
                <path v-if="mapListOpen" stroke-linecap="round" d="M11 8v8" />
                <path v-else stroke-linecap="round" d="M13 8v8" />
              </svg>
            </button>
          </div>
          <template v-if="mapListOpen">
          <div
            v-if="!loading && sortedListings.length === 0"
            class="flex flex-1 items-center justify-center px-4 py-10 text-center text-sm text-muted-foreground"
          >
            No listings match your filters.
          </div>
          <div v-else ref="mapListEl" class="min-h-0 flex-1 overflow-y-auto scrollbar-thin">
            <button
              v-for="listing in sortedListings"
              :key="listing._id"
              type="button"
              :data-listing-id="listing._id"
              class="flex w-full gap-3 border-b border-border px-4 py-3 text-left transition-colors hover:bg-muted/40"
              :class="selectedId === listing._id && 'bg-primary/5 ring-1 ring-inset ring-primary/35'"
              @click="onListSelect(listing._id)"
            >
              <div class="h-[4.25rem] w-[5.25rem] shrink-0 overflow-hidden rounded-lg bg-muted">
                <img
                  v-if="listing.images?.[0]?.url"
                  :src="listing.images[0].url"
                  :alt="listing.title"
                  class="h-full w-full object-cover"
                />
                <div v-else class="flex h-full w-full items-center justify-center text-[10px] text-muted-foreground">
                  No photo
                </div>
              </div>
              <div class="min-w-0 flex-1 py-0.5">
                <p class="text-base font-extrabold tabular-nums text-primary">
                  {{ formatListingPrice(listing.priceCents, listing.listingType) }}
                </p>
                <p class="mt-0.5 truncate text-sm font-semibold leading-snug">{{ listing.title }}</p>
                <p v-if="formatCityState(listing)" class="mt-0.5 truncate text-xs text-muted-foreground">
                  {{ formatCityState(listing) }}
                </p>
                <p class="mt-1 text-xs text-muted-foreground">
                  {{ bedsBathsLabel(listing.beds, listing.baths) }}
                  <span v-if="listing.sqft"> · {{ listing.sqft.toLocaleString() }} sq ft</span>
                </p>
              </div>
            </button>
          </div>
          </template>
        </aside>
        <div ref="mapFrameEl" class="relative min-h-0 min-w-0 flex-1">
          <ListingMap
            class="h-full min-h-[420px]"
            :listings="sortedListings"
            :selected-id="selectedId"
            :rounded="false"
            @select="onPinSelect"
            @anchor="onMapAnchor"
          />
          <div
            v-if="showMapPreviewCard && selectedListing && pinAnchor"
            class="pointer-events-none absolute z-10 w-[320px]"
            :style="desktopPinCardStyle"
          >
            <div class="pointer-events-auto relative w-full rounded-2xl border border-white/30 bg-card shadow-[0_18px_50px_rgba(0,0,0,0.45)] ring-2 ring-primary/60 dark:border-white/20">
              <button
                type="button"
                class="absolute -left-2 -top-2 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-lg transition-colors hover:bg-muted"
                aria-label="Close listing preview"
                @click="closeMapPreview"
              >
                <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.25">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              <ListingCard
                class="!w-full !max-w-none rounded-none border-0 shadow-none ring-0"
                :listing="selectedListing"
                :selected="true"
                variant="carousel"
                offset-status-badge
                show-favorite
                :favorited="favoriteIds.has(selectedListing._id)"
                @favorite-change="onFavoriteChange"
              />
            </div>
          </div>
        </div>
      </div>

      <div v-show="view === 'card'" class="h-full overflow-y-auto p-4 md:p-6">
        <div v-if="!loading && listings.length === 0" class="py-16 text-center text-sm text-muted-foreground">
          No listings match your filters.
        </div>
        <div v-else class="mx-auto grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <ListingCard
            v-for="listing in sortedListings"
            :key="listing._id"
            :listing="listing"
            :selected="selectedId === listing._id"
            show-favorite
            :favorited="favoriteIds.has(listing._id)"
            @hover="selectedId = $event"
            @favorite-change="onFavoriteChange"
          />
        </div>
      </div>

      <div v-show="view === 'table'" class="h-full overflow-y-auto p-4 md:p-6">
        <div v-if="!loading && listings.length === 0" class="py-16 text-center text-sm text-muted-foreground">
          No listings match your filters.
        </div>
        <div v-else class="mx-auto w-full max-w-6xl overflow-x-auto rounded-xl border border-border/60">
          <table class="w-full border-collapse text-sm">
            <thead>
              <tr class="border-b border-border/60 bg-muted/40 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                <th class="px-4 py-3">Home</th>
                <th class="px-4 py-3">Location</th>
                <th class="px-4 py-3">Type</th>
                <th class="whitespace-nowrap px-4 py-3">Beds / Baths</th>
                <th class="whitespace-nowrap px-4 py-3 text-right">Sq Ft</th>
                <th class="whitespace-nowrap px-4 py-3 text-right">Price</th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="listing in sortedListings"
                :key="listing._id"
                class="cursor-pointer border-b border-border/40 transition-colors last:border-0 hover:bg-muted/40"
                :class="selectedId === listing._id && 'bg-primary/5'"
                @mouseenter="selectedId = listing._id"
                @click="goListing(listing._id)"
              >
                <td class="px-4 py-3">
                  <div class="flex items-center gap-3">
                    <div class="h-12 w-16 shrink-0 overflow-hidden rounded-md bg-muted">
                      <img
                        v-if="listing.images?.[0]?.url"
                        :src="listing.images[0].url"
                        :alt="listing.title"
                        class="h-full w-full object-cover"
                      />
                    </div>
                    <div class="min-w-0">
                      <p class="truncate font-semibold">{{ listing.title }}</p>
                      <p v-if="listing.communityName" class="truncate text-xs text-muted-foreground">
                        {{ listing.communityName }}
                      </p>
                    </div>
                  </div>
                </td>
                <td class="whitespace-nowrap px-4 py-3 text-muted-foreground">
                  {{ listing.city }}, {{ listing.state }}
                </td>
                <td class="whitespace-nowrap px-4 py-3">
                  <span
                    class="inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide"
                    :class="listing.status === 'SOLD'
                      ? 'bg-deal/15 text-deal'
                      : listing.listingType === 'RENT'
                        ? 'bg-sky-600/15 text-sky-600'
                        : 'bg-primary/15 text-primary'"
                  >
                    {{ listing.status === 'SOLD' ? 'Sold' : listing.listingType === 'RENT' ? 'Rent' : 'Sale' }}
                  </span>
                </td>
                <td class="whitespace-nowrap px-4 py-3 text-muted-foreground">
                  {{ bedsBathsLabel(listing.beds, listing.baths) || '—' }}
                </td>
                <td class="whitespace-nowrap px-4 py-3 text-right tabular-nums text-muted-foreground">
                  {{ listing.sqft ? listing.sqft.toLocaleString() : '—' }}
                </td>
                <td class="whitespace-nowrap px-4 py-3 text-right font-bold tabular-nums text-primary">
                  {{ formatListingPrice(listing.priceCents, listing.listingType) }}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- Filters drawer: full-screen on mobile, side panel on desktop -->
    <Teleport to="body">
      <div v-if="filtersOpen" class="fixed inset-0 z-[70]">
        <div class="absolute inset-0 bg-black/45 max-md:hidden" @click="filtersOpen = false" />
        <aside
          class="absolute inset-0 flex w-full flex-col bg-card md:inset-y-0 md:left-auto md:right-0 md:max-w-sm md:border-l md:border-border md:shadow-2xl"
        >
          <div
            class="flex min-h-14 shrink-0 items-center justify-between border-b border-border px-4 pt-[env(safe-area-inset-top,0px)] md:h-14 md:pt-0"
          >
            <h2 class="text-base font-semibold md:text-sm">Filters</h2>
            <button
              type="button"
              class="inline-flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground"
              aria-label="Close filters"
              @click="filtersOpen = false"
            >
              <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div class="flex-1 space-y-5 overflow-y-auto p-4 md:p-4">
            <div>
              <p class="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">Transaction</p>
              <div class="inline-flex w-full rounded-xl border border-border/60 bg-muted/30 p-1">
                <button
                  v-for="opt in listingTypeOptions"
                  :key="opt.value"
                  type="button"
                  class="flex-1 rounded-lg py-2 text-xs font-bold transition-colors"
                  :class="
                    filters.listingType === opt.value
                      ? 'bg-primary text-white shadow-sm'
                      : 'text-muted-foreground hover:text-foreground'
                  "
                  @click="filters.listingType = opt.value"
                >
                  {{ opt.label }}
                </button>
              </div>
            </div>

            <div>
              <p class="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">Asset type</p>
              <div class="flex flex-wrap gap-2">
                <button
                  v-for="opt in assetTypeOptions"
                  :key="opt.value"
                  type="button"
                  class="rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors"
                  :class="
                    filters.assetType === opt.value
                      ? 'border-primary bg-primary text-white'
                      : 'border-border text-muted-foreground hover:text-foreground'
                  "
                  @click="filters.assetType = opt.value"
                >
                  {{ opt.label }}
                </button>
              </div>
            </div>

            <div>
              <label class="mb-2 block text-xs font-semibold uppercase tracking-wide text-muted-foreground">State</label>
              <select
                v-model="filters.state"
                class="flex h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
              >
                <option value="">All states</option>
                <option v-for="st in US_STATES" :key="st" :value="st">{{ st }}</option>
              </select>
            </div>

            <div>
              <p class="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">Price</p>

              <div class="price-histogram" aria-hidden="true">
                <span
                  v-for="(bar, i) in priceHistogram"
                  :key="i"
                  class="price-bar"
                  :class="bar.active ? 'bg-primary' : 'bg-primary/20'"
                  :style="{ height: bar.height + '%' }"
                />
              </div>

              <div class="range-slider">
                <div class="range-track" />
                <div class="range-fill" :style="{ left: fillLeft + '%', right: fillRight + '%' }" />
                <input
                  type="range"
                  class="range-input"
                  :min="priceBounds.min"
                  :max="priceBounds.max"
                  :step="priceStep"
                  :value="sliderMin"
                  aria-label="Minimum price"
                  @input="onSliderMin"
                />
                <input
                  type="range"
                  class="range-input"
                  :min="priceBounds.min"
                  :max="priceBounds.max"
                  :step="priceStep"
                  :value="sliderMax"
                  aria-label="Maximum price"
                  @input="onSliderMax"
                />
              </div>

              <div class="mt-1 flex items-center justify-between text-[11px] font-medium text-muted-foreground">
                <span>{{ formatBound(priceBounds.min) }}</span>
                <span>{{ formatBound(priceBounds.max) }}+</span>
              </div>

              <div class="mt-3 grid grid-cols-[1fr_auto_1fr] items-center gap-2">
                <div class="relative">
                  <span class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">$</span>
                  <Input v-model="filters.minPrice" type="number" min="0" placeholder="Min" class="pl-6" />
                </div>
                <span class="text-muted-foreground">–</span>
                <div class="relative">
                  <span class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">$</span>
                  <Input v-model="filters.maxPrice" type="number" min="0" placeholder="Max" class="pl-6" />
                </div>
              </div>
            </div>
          </div>

          <div
            class="flex shrink-0 gap-2 border-t border-border p-4"
            style="padding-bottom: calc(1rem + env(safe-area-inset-bottom, 0px))"
          >
            <Button type="button" variant="outline" class="flex-1" @click="clearFilters">Clear</Button>
            <Button type="button" class="flex-1" @click="applyFilters">Apply</Button>
          </div>
        </aside>
      </div>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onMounted, reactive, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { convex } from '@/lib/convex'
import { api } from '@/lib/convex-generated'
import { US_STATES, formatCityState, formatListingPrice, bedsBathsLabel } from '@/lib/listingFormat'
import { useUserStore } from '@/stores/user'
import Button from '@/components/ui/Button.vue'
import Input from '@/components/ui/Input.vue'
import ListingCard from '@/components/listings/ListingCard.vue'
import ListingMap, { type MapPinAnchor } from '@/components/listings/ListingMap.vue'
import MobileExplore from '@/components/mobile/MobileExplore.vue'
import { useIsMobile } from '@/composables/useIsMobile'

const { isMobile } = useIsMobile()

const route = useRoute()
const router = useRouter()
const userStore = useUserStore()

const listings = ref<any[]>([])
const loading = ref(true)
const selectedId = ref<string | null>(null)
const mapListEl = ref<HTMLElement | null>(null)
const MAP_LIST_OPEN_STORAGE_KEY = 'mh-search-map-list-open'

function readStoredMapListOpen(): boolean {
  try {
    const stored = localStorage.getItem(MAP_LIST_OPEN_STORAGE_KEY)
    if (stored === '0' || stored === 'false') return false
    if (stored === '1' || stored === 'true') return true
  } catch {
    // ignore
  }
  return true
}

const mapListOpen = ref(readStoredMapListOpen())

watch(mapListOpen, (open) => {
  try {
    localStorage.setItem(MAP_LIST_OPEN_STORAGE_KEY, open ? '1' : '0')
  } catch {
    // ignore
  }
})
const showMapPreviewCard = ref(false)
const pinAnchor = ref<MapPinAnchor | null>(null)
const mapFrameEl = ref<HTMLElement | null>(null)
const favoriteIds = ref(new Set<string>())
const VIEW_STORAGE_KEY = 'mh-search-view'

type SearchView = 'card' | 'table' | 'map'

function readStoredView(): SearchView {
  try {
    const stored = localStorage.getItem(VIEW_STORAGE_KEY)
    if (stored === 'card' || stored === 'table' || stored === 'map') return stored
  } catch {
    // ignore
  }
  return 'card'
}

const view = ref<SearchView>(readStoredView())
const filtersOpen = ref(false)

watch(view, (v) => {
  try {
    localStorage.setItem(VIEW_STORAGE_KEY, v)
  } catch {
    // ignore
  }
})

const listingTypeOptions = [
  { value: '', label: 'All' },
  { value: 'SALE', label: 'For sale' },
  { value: 'RENT', label: 'For rent' },
]

const sortOptions = [
  { value: 'newest', label: 'Newest' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
  { value: 'name_asc', label: 'Name: A to Z' },
  { value: 'name_desc', label: 'Name: Z to A' },
]

const SORT_STORAGE_KEY = 'mh-search-sort'

function readStoredSort(): string {
  try {
    const stored = localStorage.getItem(SORT_STORAGE_KEY)
    if (stored && sortOptions.some((o) => o.value === stored)) return stored
  } catch {
    // ignore
  }
  return 'newest'
}

const sort = ref(readStoredSort())

watch(sort, (v) => {
  try {
    localStorage.setItem(SORT_STORAGE_KEY, v)
  } catch {
    // ignore
  }
})

const sortedListings = computed(() => {
  const arr = [...listings.value]
  switch (sort.value) {
    case 'price_asc':
      return arr.sort((a, b) => a.priceCents - b.priceCents)
    case 'price_desc':
      return arr.sort((a, b) => b.priceCents - a.priceCents)
    case 'name_asc':
      return arr.sort((a, b) => (a.title ?? '').localeCompare(b.title ?? ''))
    case 'name_desc':
      return arr.sort((a, b) => (b.title ?? '').localeCompare(a.title ?? ''))
    default:
      return arr
  }
})

const selectedListing = computed(
  () => sortedListings.value.find((l) => l._id === selectedId.value) ?? null,
)

const assetTypeOptions = [
  { value: '', label: 'All' },
  { value: 'MOBILE_HOME', label: 'Mobile Home' },
  { value: 'TINY_HOUSE', label: 'Tiny House' },
]

const filters = reactive({
  query: (route.query.q as string) ?? '',
  listingType: (route.query.type as string) ?? '',
  assetType: (route.query.asset as string) ?? '',
  state: (route.query.state as string) ?? '',
  minPrice: (route.query.min as string) ?? '',
  maxPrice: (route.query.max as string) ?? '',
})


const activeFilterCount = computed(() => {
  let n = 0
  if (filters.listingType) n += 1
  if (filters.assetType) n += 1
  if (filters.state) n += 1
  if (filters.minPrice) n += 1
  if (filters.maxPrice) n += 1
  return n
})

const priceBounds = computed(() => {
  const prices = listings.value
    .map((l) => (l.priceCents ?? 0) / 100)
    .filter((n) => Number.isFinite(n) && n > 0)
  if (!prices.length) return { min: 0, max: 500000 }
  const lo = Math.max(0, Math.floor(Math.min(...prices) / 5000) * 5000)
  const hi = Math.ceil(Math.max(...prices) / 5000) * 5000
  return { min: lo, max: hi > lo ? hi : lo + 5000 }
})

const priceStep = computed(() => {
  const span = priceBounds.value.max - priceBounds.value.min
  return Math.max(1000, Math.round(span / 100 / 1000) * 1000)
})

const sliderMin = computed(() =>
  filters.minPrice ? Number(filters.minPrice) : priceBounds.value.min,
)
const sliderMax = computed(() =>
  filters.maxPrice ? Number(filters.maxPrice) : priceBounds.value.max,
)

function onSliderMin(e: Event) {
  const value = Number((e.target as HTMLInputElement).value)
  const clamped = Math.min(value, sliderMax.value - priceStep.value)
  filters.minPrice = clamped <= priceBounds.value.min ? '' : String(clamped)
}

function onSliderMax(e: Event) {
  const value = Number((e.target as HTMLInputElement).value)
  const clamped = Math.max(value, sliderMin.value + priceStep.value)
  filters.maxPrice = clamped >= priceBounds.value.max ? '' : String(clamped)
}

const fillLeft = computed(() => {
  const { min, max } = priceBounds.value
  const span = max - min || 1
  return ((sliderMin.value - min) / span) * 100
})

const fillRight = computed(() => {
  const { min, max } = priceBounds.value
  const span = max - min || 1
  return ((max - sliderMax.value) / span) * 100
})

const priceHistogram = computed(() => {
  const { min, max } = priceBounds.value
  const buckets = 32
  const span = max - min || 1
  const counts = new Array(buckets).fill(0)
  for (const l of listings.value) {
    const price = (l.priceCents ?? 0) / 100
    let idx = Math.floor(((price - min) / span) * buckets)
    if (idx < 0) idx = 0
    if (idx >= buckets) idx = buckets - 1
    counts[idx] += 1
  }
  const peak = Math.max(1, ...counts)
  return counts.map((c, i) => {
    const bucketStart = min + (i / buckets) * span
    const bucketEnd = min + ((i + 1) / buckets) * span
    return {
      height: c > 0 ? Math.max(8, (c / peak) * 100) : 4,
      active: bucketEnd >= sliderMin.value && bucketStart <= sliderMax.value,
    }
  })
})

function formatBound(n: number) {
  if (n >= 1_000_000) return `$${(n / 1_000_000).toFixed(n % 1_000_000 ? 1 : 0)}M`
  if (n >= 1000) return `$${Math.round(n / 1000)}k`
  return `$${n}`
}

async function loadFavoriteIds() {
  if (!userStore.user?.email) {
    favoriteIds.value = new Set()
    return
  }
  try {
    const rows = (await convex.query(api.favorites.getUserFavorites, {
      userEmail: userStore.user.email,
    })) as any[]
    favoriteIds.value = new Set(rows.map((r) => r._id))
  } catch {
    favoriteIds.value = new Set()
  }
}

function onFavoriteChange({ listingId, favorited }: { listingId: string; favorited: boolean }) {
  const next = new Set(favoriteIds.value)
  if (favorited) next.add(listingId)
  else next.delete(listingId)
  favoriteIds.value = next
}

async function loadListings() {
  loading.value = true
  try {
    listings.value = (await convex.query(api.listings.getPublicListings, {
      query: filters.query || undefined,
      listingType:
        filters.listingType === 'SALE' || filters.listingType === 'RENT'
          ? filters.listingType
          : undefined,
      assetType:
        filters.assetType === 'MOBILE_HOME' || filters.assetType === 'TINY_HOUSE'
          ? filters.assetType
          : undefined,
      state: filters.state || undefined,
      minPrice: filters.minPrice ? Math.round(Number(filters.minPrice) * 100) : undefined,
      maxPrice: filters.maxPrice ? Math.round(Number(filters.maxPrice) * 100) : undefined,
    })) as any[]

    if (!listings.value.length) {
      selectedId.value = null
    } else if (selectedId.value && !listings.value.some((l) => l._id === selectedId.value)) {
      selectedId.value = null
    }
  } finally {
    loading.value = false
  }
}

function syncQueryToRoute() {
  const q: Record<string, string> = {}
  if (filters.query) q.q = filters.query
  if (filters.listingType) q.type = filters.listingType
  if (filters.assetType) q.asset = filters.assetType
  if (filters.state) q.state = filters.state
  if (filters.minPrice) q.min = filters.minPrice
  if (filters.maxPrice) q.max = filters.maxPrice
  void router.replace({ query: q })
}

async function runSearch() {
  syncQueryToRoute()
  await loadListings()
}

async function applyFilters() {
  filtersOpen.value = false
  await runSearch()
}

function clearFilters() {
  filters.listingType = ''
  filters.assetType = ''
  filters.state = ''
  filters.minPrice = ''
  filters.maxPrice = ''
}

function onListSelect(id: string) {
  selectMapListing(id)
}

function onPinSelect(id: string) {
  selectMapListing(id)
}

function selectMapListing(id: string) {
  selectedId.value = id
  showMapPreviewCard.value = true
  void nextTick(() => scrollMapListToSelected())
}

function onMapAnchor(point: MapPinAnchor | null) {
  pinAnchor.value = point
}

function closeMapPreview() {
  showMapPreviewCard.value = false
}

const DESKTOP_CARD_WIDTH = 320
const DESKTOP_CARD_HEIGHT = 300
const DESKTOP_CARD_GAP = 18

const desktopPinCardStyle = computed(() => {
  const anchor = pinAnchor.value
  const frame = mapFrameEl.value
  if (!anchor || !frame) return { left: '0px', top: '0px', visibility: 'hidden' as const }

  const width = frame.clientWidth
  const height = frame.clientHeight
  const pad = 16

  let left = anchor.x + DESKTOP_CARD_GAP
  let top = anchor.y - DESKTOP_CARD_HEIGHT - DESKTOP_CARD_GAP

  if (left + DESKTOP_CARD_WIDTH > width - pad) {
    left = anchor.x - DESKTOP_CARD_WIDTH - DESKTOP_CARD_GAP
  }
  if (left < pad) left = pad

  if (top < pad) {
    top = anchor.y + DESKTOP_CARD_GAP
  }
  if (top + DESKTOP_CARD_HEIGHT > height - pad) {
    top = Math.max(pad, height - DESKTOP_CARD_HEIGHT - pad)
  }

  return {
    left: `${Math.round(left)}px`,
    top: `${Math.round(top)}px`,
  }
})

function scrollMapListToSelected() {
  if (!selectedId.value || !mapListEl.value) return
  const el = mapListEl.value.querySelector<HTMLElement>(`[data-listing-id="${selectedId.value}"]`)
  el?.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
}

function goListing(id: string) {
  void router.push(`/listings/${id}`)
}

function hydrateFromRoute() {
  filters.query = (route.query.q as string) ?? ''
  filters.listingType = (route.query.type as string) ?? ''
  filters.assetType = (route.query.asset as string) ?? ''
  filters.state = (route.query.state as string) ?? ''
  filters.minPrice = (route.query.min as string) ?? ''
  filters.maxPrice = (route.query.max as string) ?? ''
}

onMounted(() => {
  void loadListings()
  void loadFavoriteIds()
})

watch(
  () => userStore.user?.email,
  () => {
    void loadFavoriteIds()
  },
)

watch(
  () => route.query,
  () => {
    hydrateFromRoute()
    void loadListings()
  },
)
</script>

<style scoped>
.search-gradient-border {
  background: linear-gradient(
    105deg,
    hsl(var(--primary)) 0%,
    hsl(var(--brand-iq)) 55%,
    hsl(168 55% 36%) 100%
  );
}

.price-histogram {
  display: flex;
  align-items: flex-end;
  gap: 2px;
  height: 56px;
  padding: 0 4px;
  margin-bottom: 6px;
}

.price-bar {
  flex: 1;
  min-height: 3px;
  border-radius: 2px 2px 0 0;
  transition: background-color 0.15s ease;
}

.range-slider {
  position: relative;
  height: 20px;
}

.range-track {
  position: absolute;
  top: 50%;
  left: 0;
  right: 0;
  height: 4px;
  transform: translateY(-50%);
  border-radius: 9999px;
  background: hsl(var(--border));
}

.range-fill {
  position: absolute;
  top: 50%;
  height: 4px;
  transform: translateY(-50%);
  border-radius: 9999px;
  background: hsl(var(--primary));
}

.range-input {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 20px;
  margin: 0;
  background: transparent;
  pointer-events: none;
  -webkit-appearance: none;
  appearance: none;
}

.range-input::-webkit-slider-thumb {
  pointer-events: auto;
  -webkit-appearance: none;
  appearance: none;
  height: 18px;
  width: 18px;
  border-radius: 9999px;
  background: #fff;
  border: 2px solid hsl(var(--primary));
  cursor: pointer;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.25);
}

.range-input::-moz-range-thumb {
  pointer-events: auto;
  height: 18px;
  width: 18px;
  border-radius: 9999px;
  background: #fff;
  border: 2px solid hsl(var(--primary));
  cursor: pointer;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.25);
}

.range-input::-webkit-slider-runnable-track {
  background: transparent;
}

.range-input::-moz-range-track {
  background: transparent;
}
</style>
