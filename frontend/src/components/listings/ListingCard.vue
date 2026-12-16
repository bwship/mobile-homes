<template>
  <router-link
    v-if="variant === 'mobile'"
    :to="`/listings/${listing._id}`"
    class="m-panel group block overflow-hidden"
  >
    <div class="relative h-[174px] bg-muted">
      <img
        v-if="listing.images?.[0]?.url"
        :src="listing.images[0].url"
        :alt="listing.title"
        class="h-full w-full object-cover"
      />
      <span class="absolute left-2.5 top-2.5 rounded-md bg-card px-1.5 py-1 text-[10px] font-bold">
        {{ assetLabel }}
      </span>
      <button
        v-if="showFavorite"
        type="button"
        class="absolute right-2.5 top-2.5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-card text-primary shadow-sm"
        :aria-label="isFavorited ? 'Remove from favorites' : 'Save'"
        @click.prevent.stop="onFavoriteClick"
      >
        <svg
          class="h-4 w-4"
          :class="isFavorited ? 'fill-primary' : 'fill-none'"
          viewBox="0 0 24 24"
          stroke="currentColor"
          stroke-width="2"
        >
          <path d="M12 21 3 12c-6-8 4-12 9-5 5-7 15-3 9 5l-9 9z" />
        </svg>
      </button>
    </div>
    <div class="p-3">
      <p class="text-2xl font-extrabold text-primary">
        {{ formatListingPrice(listing.priceCents, listing.listingType) }}
      </p>
      <p class="mt-1 text-sm text-muted-foreground">
        {{ bedsBathsLabel(listing.beds, listing.baths) }}
        <span v-if="listing.sqft"> · {{ listing.sqft.toLocaleString() }} sqft</span>
      </p>
      <strong class="mt-1 block">{{ listing.title }}</strong>
      <p class="text-xs text-muted-foreground">
        {{ listing.city }}, {{ listing.state }}
        <span v-if="listing.propertyScope"> · {{ listing.propertyScope }}</span>
      </p>
      <div class="mt-2 flex items-center justify-between text-xs">
        <span class="text-muted-foreground">View home</span>
        <span class="font-semibold text-primary">›</span>
      </div>
    </div>
  </router-link>

  <router-link
    v-else
    :to="`/listings/${listing._id}`"
    class="group block overflow-hidden transition-all duration-300"
    :class="cardClass"
    @mouseenter="$emit('hover', listing._id)"
    @focus="$emit('hover', listing._id)"
  >
    <div class="relative overflow-hidden bg-muted" :class="imageWrapClass">
      <img
        v-if="listing.images?.[0]?.url"
        :src="listing.images[0].url"
        :alt="listing.title"
        class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div v-else class="flex h-full w-full items-center justify-center text-sm text-muted-foreground">
        No photo
      </div>
      <span
        class="absolute top-3 rounded-md px-2 py-1 text-[11px] font-bold uppercase tracking-wide"
        :class="[badgePositionClass, badgeClass]"
      >
        {{ badgeLabel }}
      </span>
      <button
        v-if="showFavorite"
        type="button"
        class="absolute right-3 top-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-background/90 shadow-sm backdrop-blur-sm transition-colors hover:bg-background"
        :aria-label="isFavorited ? 'Remove from favorites' : 'Save to favorites'"
        :disabled="favoriteBusy"
        @click.prevent.stop="onFavoriteClick"
      >
        <svg
          class="h-5 w-5 transition-colors"
          :class="isFavorited ? 'fill-red-500 text-red-500' : 'fill-none text-muted-foreground'"
          viewBox="0 0 24 24"
          stroke="currentColor"
          stroke-width="2"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M4.318 6.318a4.5 4.5 0 016.364 0L12 7.636l1.318-1.318a4.5 4.5 0 116.364 6.364L12 20.364l-7.682-7.682a4.5 4.5 0 010-6.364z"
          />
        </svg>
      </button>
    </div>
    <div :class="bodyClass">
      <div class="flex items-start justify-between gap-3">
        <div class="min-w-0 flex-1">
          <p class="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
            {{ listing.city }}, {{ listing.state }}
          </p>
          <h3 class="mt-1 font-bold leading-snug line-clamp-2 group-hover:text-primary transition-colors" :class="titleClass">
            {{ listing.title }}
          </h3>
        </div>
        <span class="shrink-0 text-right font-extrabold tabular-nums text-primary" :class="priceClass">
          {{ formatListingPrice(listing.priceCents, listing.listingType) }}
        </span>
      </div>
      <p class="mt-2 text-sm text-muted-foreground">
        {{ bedsBathsLabel(listing.beds, listing.baths) }}
        <span v-if="listing.sqft"> · {{ listing.sqft.toLocaleString() }} sq ft</span>
      </p>
      <p v-if="listing.communityName" class="mt-1.5 text-xs text-muted-foreground line-clamp-1">
        {{ listing.communityName }}
      </p>
      <p class="mt-3 text-xs font-semibold text-primary opacity-0 transition-opacity group-hover:opacity-100">
        View listing →
      </p>
    </div>
  </router-link>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { cn } from '@/lib/utils'
import { formatListingPrice, bedsBathsLabel } from '@/lib/listingFormat'
import { assetTypeLabel } from '@/lib/listingStudioOptions'
import { convex } from '@/lib/convex'
import { api } from '@/lib/convex-generated'
import { useUserStore } from '@/stores/user'
import { useFavoritesStore } from '@/stores/favorites'
import { useAuthModalStore } from '@/stores/authModal'

const props = withDefaults(
  defineProps<{
    listing: any
    selected?: boolean
    variant?: 'grid' | 'carousel' | 'mobile'
    showFavorite?: boolean
    favorited?: boolean
    /** Nudge status chip right (e.g. map popup with a dismiss control top-left). */
    offsetStatusBadge?: boolean
  }>(),
  { variant: 'grid', showFavorite: true, favorited: false, offsetStatusBadge: false },
)

const emit = defineEmits<{
  hover: [id: string]
  'favorite-change': [payload: { listingId: string; favorited: boolean }]
}>()

const userStore = useUserStore()
const favoritesStore = useFavoritesStore()
const authModal = useAuthModalStore()
const favoriteBusy = ref(false)
const localFavorited = ref(props.favorited)

watch(
  () => props.favorited,
  (v) => {
    localFavorited.value = v
  },
)

const isFavorited = computed(() => localFavorited.value)

const cardClass = computed(() =>
  cn(
    'rounded-2xl border border-border/60 bg-card hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5',
    props.variant === 'carousel' && 'carousel-card w-[82vw] max-w-[320px] shrink-0 sm:w-[300px] md:w-[320px]',
    props.variant === 'grid' && 'rounded-xl',
    props.selected && 'ring-2 ring-primary',
  ),
)

const imageWrapClass = computed(() =>
  props.variant === 'carousel' ? 'aspect-[16/10]' : 'aspect-[4/3]',
)

const bodyClass = computed(() => (props.variant === 'carousel' ? 'p-4' : 'p-4'))

const titleClass = computed(() => (props.variant === 'carousel' ? 'text-base' : 'text-sm font-semibold'))

const priceClass = computed(() => (props.variant === 'carousel' ? 'text-base' : 'text-sm font-bold'))

const isSold = computed(() => props.listing.status === 'SOLD')

const assetLabel = computed(() => assetTypeLabel(props.listing.assetType) || 'Home')

const badgeLabel = computed(() => {
  if (isSold.value) return 'Sold'
  return props.listing.listingType === 'RENT' ? 'For Rent' : 'For Sale'
})

const badgeClass = computed(() => {
  if (isSold.value) return 'bg-deal text-deal-foreground shadow-[0_0_14px_hsl(var(--deal)/0.45)]'
  return props.listing.listingType === 'RENT'
    ? 'bg-sky-600 text-white'
    : 'bg-primary text-white'
})

const badgePositionClass = computed(() => (props.offsetStatusBadge ? 'left-11' : 'left-3'))

async function onFavoriteClick() {
  if (favoriteBusy.value) return
  if (!userStore.user?.email) {
    authModal.requireFavorites()
    return
  }
  favoriteBusy.value = true
  try {
    const res = await convex.mutation(api.favorites.toggleFavorite, {
      userEmail: userStore.user.email,
      listingId: props.listing._id,
    })
    const next = Boolean((res as any).favorited)
    localFavorited.value = next
    await favoritesStore.refresh()
    emit('favorite-change', { listingId: props.listing._id, favorited: next })
  } finally {
    favoriteBusy.value = false
  }
}
</script>
