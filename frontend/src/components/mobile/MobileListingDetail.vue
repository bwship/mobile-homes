<template>
  <div class="pb-24 lg:hidden">
    <button type="button" class="px-4 py-3 text-sm font-semibold text-primary" @click="emit('back')">
      ‹ Back to homes
    </button>

    <div class="relative mx-4 h-[220px] overflow-hidden rounded-xl bg-muted">
      <img v-if="heroImage" :src="heroImage" alt="" class="h-full w-full object-cover" />
      <span class="absolute left-2 top-2 rounded-md bg-card px-1.5 py-0.5 text-[10px] font-bold">
        {{ assetTypeLabel(listing.assetType) }}
      </span>
      <button
        type="button"
        class="absolute right-2 top-2 flex h-9 w-9 items-center justify-center rounded-full bg-card"
        @click="emit('toggle-favorite')"
      >
        <svg
          class="h-5 w-5"
          :class="favorited ? 'fill-red-500 text-red-500' : 'text-primary'"
          viewBox="0 0 24 24"
          stroke="currentColor"
          stroke-width="2"
        >
          <path d="M12 21 3 12c-6-8 4-12 9-5 5-7 15-3 9 5l-9 9z" />
        </svg>
      </button>
    </div>

    <div class="px-4 pt-4">
      <p class="text-3xl font-extrabold text-primary">
        {{ formatListingPrice(listing.priceCents, listing.listingType) }}
      </p>
      <h1 class="mt-2 text-xl font-bold">{{ listing.title }}</h1>
      <p class="mt-1 text-sm text-muted-foreground">
        {{ bedsBathsLabel(listing.beds, listing.baths) }}
        <span v-if="listing.sqft"> · {{ listing.sqft.toLocaleString() }} sqft</span>
      </p>
      <p v-if="cityState || listing.propertyScope" class="text-xs text-muted-foreground">
        <span v-if="cityState">{{ cityState }}</span>
        <span v-if="cityState && listing.propertyScope"> · </span>
        <span v-if="listing.propertyScope">{{ listing.propertyScope }}</span>
      </p>

      <div v-if="listing.previewOnly || listing.status === 'PENDING'" class="m-notice mt-3">
        Pending preview — not visible to the public until approved.
      </div>

      <h2 class="mt-6 text-lg font-bold">Interested in this home?</h2>
      <button
        v-if="primaryAction"
        type="button"
        class="m-btn-primary mt-2"
        @click="emit('action', primaryAction)"
      >
        {{ primaryAction }}
      </button>
      <button
        v-for="action in secondaryActions"
        :key="action"
        type="button"
        class="m-btn-secondary mt-2"
        @click="emit('action', action)"
      >
        {{ action }}
      </button>
      <div v-if="gridActions.length" class="mt-2 grid grid-cols-2 gap-2">
        <button
          v-for="action in gridActions"
          :key="action"
          type="button"
          class="m-btn-secondary"
          @click="emit('action', action)"
        >
          {{ action }}
        </button>
      </div>

      <h2 class="mt-6 text-lg font-bold">Explore this home</h2>
      <div class="mt-2 grid grid-cols-2 gap-2">
        <button type="button" class="m-btn-secondary" @click="emit('scroll-gallery')">Photos</button>
        <button type="button" class="m-btn-secondary" @click="openFloorplan">Floor plan</button>
        <button type="button" class="m-btn-secondary col-span-2" @click="openTour">3D tour</button>
      </div>

      <h2 class="mt-6 text-lg font-bold">Home specifications</h2>
      <ListingDetailSections
        class="mt-2 [&_section]:rounded-xl"
        :listing="listing"
        :can-manage="canManage"
        @edit="emit('edit-section', $event)"
      />

      <router-link
        v-if="canManage"
        :to="`/listings/${listing._id}/studio`"
        class="m-btn-secondary mt-4 block w-full text-center"
      >
        Edit full listing
      </router-link>

      <h2 class="mt-6 text-lg font-bold">Complete your home purchase</h2>
      <div class="mt-3">
        <ProCategoryTiles />
      </div>

      <div id="listing-message-mobile" class="mt-8">
        <slot name="message" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { formatCityState, formatListingPrice, bedsBathsLabel } from '@/lib/listingFormat'
import { assetTypeLabel } from '@/lib/listingStudioOptions'
import type { StudioStepId } from '@/lib/listingStudioOptions'
import ListingDetailSections from '@/components/listings/ListingDetailSections.vue'
import ProCategoryTiles from '@/components/mobile/ProCategoryTiles.vue'

const props = defineProps<{
  listing: any
  heroImage: string | null
  favorited: boolean
  canManage: boolean
  actions: string[]
}>()

const emit = defineEmits<{
  back: []
  'toggle-favorite': []
  action: [string]
  'scroll-gallery': []
  'edit-section': [StudioStepId]
}>()

const cityState = computed(() => formatCityState(props.listing))

const primaryAction = computed(() => props.actions[0] ?? null)
const secondaryActions = computed(() => props.actions.slice(1, 3))
const gridActions = computed(() => props.actions.slice(3, 5))

function openFloorplan() {
  const doc = props.listing.documents?.find((d: any) => d.kind === 'floorplan' && d.url)
  if (doc?.url) window.open(doc.url, '_blank')
}

function openTour() {
  const url = props.listing.matterportUrl || props.listing.videoUrl
  if (url) window.open(url, '_blank')
}
</script>