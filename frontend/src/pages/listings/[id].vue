<template>
  <div class="listing-detail">
    <ListingDetailSkeleton v-if="loading" />
    <div v-else-if="!listing" class="px-4 py-16 text-center">
      <h1 class="mb-2 text-2xl font-semibold">Listing not found</h1>
      <router-link to="/search" class="text-primary hover:underline">Back to search</router-link>
    </div>
    <MobileListingDetail
      v-if="listing"
      :listing="listing"
      :hero-image="heroImage"
      :favorited="favorited"
      :can-manage="canManage"
      :actions="detailActions"
      @back="goBack"
      @toggle-favorite="toggleFavorite"
      @action="onDetailAction"
      @scroll-gallery="scrollToGallery"
      @edit-section="openSectionEdit"
    >
      <template #message>
        <h2 class="text-lg font-semibold">Message dealer</h2>
        <form v-if="userStore.user" class="mt-3 space-y-3" @submit.prevent="submitMessage">
          <textarea
            v-model="messageBody"
            rows="4"
            required
            class="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
          />
          <p v-if="inquiryError" class="text-sm text-destructive">{{ inquiryError }}</p>
          <p v-if="inquirySent" class="text-sm text-green-600">Message sent.</p>
          <Button type="submit" class="w-full" :loading="inquiryLoading">Send message</Button>
        </form>
        <router-link v-else to="/login" class="mt-2 block">
          <Button class="w-full" variant="outline">Log in to message</Button>
        </router-link>
      </template>
    </MobileListingDetail>

    <div v-if="listing" class="hidden lg:block">
      <div class="mb-4 hidden items-center justify-between gap-3 px-4 md:flex md:px-6 lg:px-0">
        <p class="text-[11px] leading-none text-muted-foreground">
          <router-link to="/" class="hover:text-foreground">Home</router-link>
          <span class="mx-1.5">›</span>
          <router-link to="/search" class="hover:text-foreground">Search</router-link>
          <span class="mx-1.5">›</span>
          <span class="text-foreground">{{ listing.title }}</span>
        </p>
        <button
          type="button"
          class="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-semibold text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          @click="goBack"
        >
          Back
        </button>
      </div>

      <div class="listing-detail-gallery">
        <div class="listing-detail-hero relative">
              <img
                v-if="heroImage"
                :src="heroImage"
                :alt="listing.title"
                class="h-full w-full object-cover"
              />
              <div v-else class="flex h-full w-full items-center justify-center text-muted-foreground">
                No photos yet
              </div>

              <div class="absolute inset-x-0 top-0 flex items-start justify-between gap-3 p-3 md:hidden">
                <button
                  type="button"
                  class="inline-flex h-10 items-center gap-1.5 rounded-full bg-black/55 px-3 text-sm font-semibold text-white shadow-lg backdrop-blur-sm"
                  aria-label="Back"
                  @click="goBack"
                >
                  <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.25">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7" />
                  </svg>
                  Back
                </button>
                <button
                  type="button"
                  class="inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/55 text-white shadow-lg backdrop-blur-sm"
                  :aria-label="favorited ? 'Remove from favorites' : 'Save to favorites'"
                  @click="toggleFavorite"
                >
                  <svg
                    class="h-5 w-5"
                    :class="favorited ? 'fill-red-500 text-red-500' : 'fill-none'"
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

              <div
                v-if="listing.images?.length"
                class="absolute bottom-3 right-3 rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm md:hidden"
              >
                {{ activeImage + 1 }} / {{ listing.images.length }}
              </div>
        </div>
      </div>

      <div
        v-if="listing.images?.length > 1"
        class="flex gap-2 overflow-x-auto pb-1 pt-3 scrollbar-hide lg:pt-4"
      >
        <button
          v-for="(img, idx) in listing.images"
          :key="img._id"
          type="button"
          class="h-14 w-20 shrink-0 overflow-hidden rounded-lg border-2 md:h-16 md:w-24"
          :class="activeImage === idx ? 'border-primary' : 'border-transparent'"
          @click="activeImage = idx"
        >
          <img :src="img.url" alt="" class="h-full w-full object-cover" />
        </button>
      </div>

      <div class="mt-8 grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_400px]">
        <div class="min-w-0 space-y-5">
            <div class="flex flex-wrap items-center gap-2">
              <span
                v-if="listing.previewOnly || listing.status === 'PENDING'"
                class="inline-flex rounded-full bg-amber-500/15 px-2.5 py-1 text-xs font-semibold text-amber-700 dark:text-amber-400"
              >
                Pending preview
              </span>
              <span
                class="inline-flex rounded-full px-2.5 py-1 text-xs font-semibold"
                :class="listing.listingType === 'RENT' ? 'bg-blue-600 text-white' : 'bg-primary text-white'"
              >
                {{
                  listing.listingType === 'RENT'
                    ? 'For Rent'
                    : listing.listingType === 'RENT_TO_OWN'
                      ? 'Rent to own'
                      : 'For Sale'
                }}
              </span>
            </div>

            <div class="flex items-start justify-between gap-3">
              <div class="min-w-0 flex-1">
                <h1 class="text-[1.65rem] font-extrabold leading-tight tracking-tight md:text-3xl">
                  {{ listing.title }}
                </h1>
                <p v-if="locationLine" class="mt-1.5 text-sm text-muted-foreground md:text-base">{{ locationLine }}</p>
                <p
                  v-else-if="canManage && (listing.previewOnly || listing.status === 'PENDING')"
                  class="mt-1.5 text-sm italic text-muted-foreground md:text-base"
                >
                  Location pending
                </p>
              </div>
              <div class="hidden shrink-0 items-center gap-1 md:flex">
                <button
                  type="button"
                  class="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border transition-colors hover:bg-muted"
                  :aria-label="favorited ? 'Remove from favorites' : 'Save to favorites'"
                  @click="toggleFavorite"
                >
                  <svg
                    class="h-5 w-5 transition-colors"
                    :class="favorited ? 'fill-red-500 text-red-500' : 'fill-none text-muted-foreground'"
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
                <button
                  v-if="canManage"
                  type="button"
                  class="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-primary transition-colors hover:bg-primary/10"
                  aria-label="Edit listing"
                  @click="openSectionEdit('identity')"
                >
                  <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"
                    />
                  </svg>
                </button>
              </div>
            </div>

            <div class="flex items-end justify-between gap-3 border-b border-border/70 pb-5">
              <div>
                <div class="text-3xl font-extrabold tracking-tight text-primary">
                  {{ formatListingPrice(listing.priceCents, listing.listingType) }}
                </div>
                <p v-if="lotRent" class="mt-1 text-sm text-muted-foreground">{{ lotRent }}</p>
              </div>
              <button
                v-if="canManage"
                type="button"
                class="inline-flex h-10 items-center gap-1.5 rounded-full border border-border px-3 text-sm font-semibold text-primary md:hidden"
                @click="openSectionEdit('identity')"
              >
                Edit
              </button>
            </div>

            <div class="listing-detail-specs">
              <div v-if="listing.beds != null" class="listing-detail-spec">
                <p class="text-lg font-extrabold leading-none">{{ listing.beds }}</p>
                <p class="mt-1 text-xs text-muted-foreground">Beds</p>
              </div>
              <div v-if="listing.baths != null" class="listing-detail-spec">
                <p class="text-lg font-extrabold leading-none">{{ listing.baths }}</p>
                <p class="mt-1 text-xs text-muted-foreground">Baths</p>
              </div>
              <div v-if="listing.sqft != null" class="listing-detail-spec">
                <p class="text-lg font-extrabold leading-none">{{ listing.sqft.toLocaleString() }}</p>
                <p class="mt-1 text-xs text-muted-foreground">Sq ft</p>
              </div>
              <div v-if="listing.yearBuilt" class="listing-detail-spec">
                <p class="text-lg font-extrabold leading-none">{{ listing.yearBuilt }}</p>
                <p class="mt-1 text-xs text-muted-foreground">Built</p>
              </div>
              <div v-if="listing.widthFeet && listing.lengthFeet" class="listing-detail-spec">
                <p class="text-lg font-extrabold leading-none">{{ listing.widthFeet }}×{{ listing.lengthFeet }}</p>
                <p class="mt-1 text-xs text-muted-foreground">Ft</p>
              </div>
              <div v-if="listing.sections" class="listing-detail-spec">
                <p class="text-lg font-extrabold leading-none">{{ listing.sections }}</p>
                <p class="mt-1 text-xs text-muted-foreground">Sections</p>
              </div>
              <div v-if="listing.condition" class="listing-detail-spec">
                <p class="text-base font-extrabold leading-none">{{ listing.condition }}</p>
                <p class="mt-1 text-xs text-muted-foreground">Condition</p>
              </div>
            </div>

            <p
              v-if="listing.manufacturer"
              class="rounded-xl border border-border bg-card px-4 py-3 text-sm font-semibold"
            >
              {{ listing.manufacturer }}
              <span v-if="listing.model" class="font-normal text-muted-foreground"> · {{ listing.model }}</span>
            </p>

            <div class="grid grid-cols-2 gap-2 md:flex md:flex-wrap">
              <Button
                v-for="action in detailActions"
                :key="action"
                variant="outline"
                size="sm"
                class="justify-center md:shrink-0"
                @click="onDetailAction(action)"
              >
                {{ action }}
              </Button>
            </div>

            <Card class="lg:hidden">
              <CardContent class="space-y-3 p-4">
                <div>
                  <h2 class="text-base font-semibold">Dealer</h2>
                  <router-link
                    v-if="listing.organizationId"
                    :to="`/dealers/${listing.organizationId}`"
                    class="text-sm text-primary hover:underline"
                  >
                    {{ listing.organizationName }}
                  </router-link>
                </div>
                <Button class="w-full" @click="scrollToMessage">Message dealer</Button>
              </CardContent>
            </Card>

            <div class="space-y-3">
              <p v-if="listing.propertyScope || listing.assetType" class="text-sm text-muted-foreground">
                <span v-if="listing.propertyScope">{{ listing.propertyScope }}</span>
                <span v-if="listing.propertyScope && listing.assetType"> · </span>
                <span v-if="listing.assetType">{{ assetTypeLabel(listing.assetType) }}</span>
              </p>
              <p v-if="listing.communityName" class="text-sm text-muted-foreground">
                Community: {{ listing.communityName }}
              </p>
              <div class="prose prose-sm max-w-none dark:prose-invert">
                <p class="whitespace-pre-wrap leading-relaxed">
                  {{ listing.description || 'Contact the dealer for more details about this home.' }}
                </p>
              </div>
            </div>

            <ListingDetailSections
              :listing="listing"
              :can-manage="canManage"
              @edit="openSectionEdit"
            />

            <div v-if="canManage" class="flex flex-wrap gap-2">
              <router-link
                :to="`/listings/${listing._id}/studio`"
                class="text-sm font-semibold text-primary hover:underline"
              >
                Open full Listing Studio
              </router-link>
            </div>

            <div class="h-56 overflow-hidden rounded-xl md:h-64">
              <ListingMap :listings="[listing]" :center="{ lat: listing.lat, lng: listing.lng }" :zoom="14" />
            </div>

            <div id="listing-message" class="scroll-mt-24 pb-4 lg:hidden">
              <Card>
                <CardContent class="space-y-4 p-5">
                  <div>
                    <h2 class="text-lg font-semibold">Message dealer</h2>
                    <p class="mt-1 text-sm text-muted-foreground">{{ listing.organizationName }}</p>
                  </div>

                  <form
                    v-if="userStore.user"
                    class="space-y-3"
                    @submit.prevent="submitMessage"
                  >
                    <textarea
                      v-model="messageBody"
                      rows="4"
                      required
                      class="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                      placeholder="I'm interested in scheduling a tour…"
                    />
                    <p v-if="inquiryError" class="text-sm text-destructive">{{ inquiryError }}</p>
                    <p v-if="inquirySent" class="text-sm text-green-600">Message sent — check Messages in the top bar.</p>
                    <Button type="submit" class="w-full" :loading="inquiryLoading" loading-text="Sending…">
                      Send message
                    </Button>
                  </form>
                  <div v-else class="space-y-3">
                    <p class="text-sm text-muted-foreground">Log in to message this dealer in-app.</p>
                    <router-link to="/login">
                      <Button class="w-full" variant="outline">Log in to message</Button>
                    </router-link>
                  </div>
                </CardContent>
              </Card>
            </div>
        </div>

        <aside class="sticky top-24">
          <Card>
            <CardContent class="space-y-4 p-6">
              <div>
                <h2 class="text-lg font-semibold">Dealer</h2>
                <router-link
                  v-if="listing.organizationId"
                  :to="`/dealers/${listing.organizationId}`"
                  class="text-primary hover:underline"
                >
                  {{ listing.organizationName }}
                </router-link>
              </div>

              <form
                v-if="userStore.user"
                class="space-y-3 border-t border-border pt-2"
                @submit.prevent="submitMessage"
              >
                <h3 class="font-medium">Message dealer</h3>
                <textarea
                  ref="messageInput"
                  v-model="messageBody"
                  rows="4"
                  required
                  class="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  placeholder="I'm interested in scheduling a tour…"
                />
                <p v-if="inquiryError" class="text-sm text-destructive">{{ inquiryError }}</p>
                <p v-if="inquirySent" class="text-sm text-green-600">Message sent — check Messages in the top bar.</p>
                <Button type="submit" class="w-full" :loading="inquiryLoading" loading-text="Sending…">
                  Send message
                </Button>
              </form>
              <div v-else class="space-y-3 border-t border-border pt-2">
                <h3 class="font-medium">Message dealer</h3>
                <p class="text-sm text-muted-foreground">Log in to message this dealer in-app.</p>
                <router-link to="/login">
                  <Button class="w-full" variant="outline">Log in to message</Button>
                </router-link>
              </div>
            </CardContent>
          </Card>
        </aside>
      </div>

    </div>
  </div>

  <ListingSectionEditor
    v-if="userStore.user?.email && listing"
    :open="sectionEditOpen"
    :section="editingSection"
    :listing="listing"
    :user-email="userStore.adminApiEmail || userStore.user.email"
    @close="sectionEditOpen = false"
    @saved="onListingSaved"
  />
</template>

<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { convex } from '@/lib/convex'
import { api } from '@/lib/convex-generated'
import { useUserStore } from '@/stores/user'
import { useInboxStore } from '@/stores/inbox'
import { useMessagesStore } from '@/stores/messages'
import { useFavoritesStore } from '@/stores/favorites'
import { useAuthModalStore } from '@/stores/authModal'
import { formatListingLocation, formatListingPrice, formatLotRent } from '@/lib/listingFormat'
import Button from '@/components/ui/Button.vue'
import Card from '@/components/ui/Card.vue'
import CardContent from '@/components/ui/CardContent.vue'
import ListingMap from '@/components/listings/ListingMap.vue'
import ListingDetailSkeleton from '@/components/listings/ListingDetailSkeleton.vue'
import ListingDetailSections from '@/components/listings/ListingDetailSections.vue'
import ListingSectionEditor from '@/components/listings/ListingSectionEditor.vue'
import MobileListingDetail from '@/components/mobile/MobileListingDetail.vue'
import { assetTypeLabel } from '@/lib/listingStudioOptions'
import type { StudioStepId } from '@/lib/listingStudioOptions'

const route = useRoute()
const router = useRouter()
const userStore = useUserStore()
const inboxStore = useInboxStore()
const messagesStore = useMessagesStore()
const favoritesStore = useFavoritesStore()
const authModal = useAuthModalStore()

const listing = ref<any>(null)
const loading = ref(true)
const activeImage = ref(0)
const favorited = ref(false)
const canManage = ref(false)
const sectionEditOpen = ref(false)
const editingSection = ref<StudioStepId | null>(null)
const inquiryLoading = ref(false)
const inquirySent = ref(false)
const inquiryError = ref<string | null>(null)
const messageBody = ref('')
const messageInput = ref<HTMLTextAreaElement | null>(null)

const heroImage = computed(() => listing.value?.images?.[activeImage.value]?.url ?? null)
const lotRent = computed(() => formatLotRent(listing.value?.lotRentCents))
const locationLine = computed(() => (listing.value ? formatListingLocation(listing.value) : null))

const detailActions = computed(() => {
  const enabled = listing.value?.enabledActions
  if (Array.isArray(enabled) && enabled.length) return enabled
  return ['Schedule tour', 'Request quote', 'Make offer', 'Request information']
})

function openSectionEdit(section: StudioStepId) {
  editingSection.value = section
  sectionEditOpen.value = true
}

function goBack() {
  if (window.history.length > 1) {
    router.back()
    return
  }
  void router.push('/search')
}

function scrollToMessage() {
  document.getElementById('listing-message')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  document.getElementById('listing-message-mobile')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
}

function scrollToGallery() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

function onDetailAction(action: string) {
  if (!userStore.user) {
    authModal.show({
      mode: 'login',
      title: action,
      reason: `Log in to ${action.toLowerCase()} on this home.`,
    })
    return
  }
  messageBody.value = `Hi — I'd like to ${action.toLowerCase()} for ${listing.value?.title ?? 'this home'}.`
  scrollToMessage()
  messageInput.value?.focus()
}

async function loadListing() {
  const id = route.params.id as string
  loading.value = true
  try {
    listing.value = await convex.query(api.listings.getPublicListing, {
      listingId: id as any,
      viewerEmail: userStore.adminApiEmail || userStore.user?.email,
    })
    activeImage.value = 0
    if (userStore.user?.email && listing.value) {
      const [isFav, manage] = await Promise.all([
        convex.query(api.favorites.isFavorite, {
          userEmail: userStore.user.email,
          listingId: id as any,
        }),
        convex.query(api.listings.canManageListing, {
          userEmail: userStore.adminApiEmail || userStore.user.email,
          listingId: id as any,
        }),
      ])
      favorited.value = Boolean(isFav)
      canManage.value = Boolean(manage)
    } else {
      favorited.value = false
      canManage.value = false
    }
  } finally {
    loading.value = false
  }
}

async function onListingSaved() {
  await loadListing()
}

onMounted(loadListing)

watch(
  () => [route.params.id, userStore.user?.email, userStore.adminApiEmail],
  () => {
    void loadListing()
  },
)

async function toggleFavorite() {
  if (!listing.value) return
  if (!userStore.user?.email) {
    authModal.requireFavorites()
    return
  }
  const res = await convex.mutation(api.favorites.toggleFavorite, {
    userEmail: userStore.user.email,
    listingId: listing.value._id,
  })
  favorited.value = (res as any).favorited
  await favoritesStore.refresh()
}

async function submitMessage() {
  if (!listing.value) return
  inquiryLoading.value = true
  inquiryError.value = null
  inquirySent.value = false
  try {
    const result = await messagesStore.sendListingMessage(listing.value._id, messageBody.value)
    messageBody.value = ''
    inquirySent.value = true
    inboxStore.open('messages', result.conversationId)
  } catch (err) {
    inquiryError.value = err instanceof Error ? err.message : 'Could not send message'
  } finally {
    inquiryLoading.value = false
  }
}
</script>
