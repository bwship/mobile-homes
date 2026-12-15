<template>
  <MobileExplore v-if="isMobile" />
  <div v-else>
    <section class="hero-fold">
      <div class="relative z-[1] px-[7%] pb-[75px] pt-[85px] max-md:px-[5%] max-md:pb-12 max-md:pt-12">
        <p class="prefab-eyebrow">The Manufactured & Modular Housing Platform</p>
        <h1 class="hero-headline mt-4 max-w-4xl text-white">
          Find the home.<br />
          Build the life.
        </h1>
        <p class="mt-4 max-w-xl text-lg text-[#c4d8d6]">
          Discover factory-built homes, land and the people who make it possible.
        </p>

        <form class="hero-search-shell mt-7" @submit.prevent="goSearch">
          <div class="hero-search-inner">
            <input
              v-model="query"
              type="search"
              placeholder="Describe your ideal home, location or features…"
              class="min-w-0 flex-1 border-0 bg-transparent px-3 py-3 text-[#101820] outline-none placeholder:text-muted-foreground"
            />
          </div>
          <button type="submit" class="hero-search-btn">Search homes</button>
        </form>
      </div>
    </section>

    <div class="prefab-wrap">
      <Card
        v-if="userStore.isDealer && !userStore.user?.isApproved"
        class="mb-10 border-yellow-200 bg-yellow-50 dark:border-yellow-900 dark:bg-yellow-900/20"
      >
        <CardContent class="p-6">
          <h3 class="mb-2 font-semibold text-yellow-900 dark:text-yellow-100">Dealer account pending approval</h3>
          <p class="text-sm text-yellow-800 dark:text-yellow-200">
            An administrator will review your account before you can publish listings.
          </p>
        </CardContent>
      </Card>

      <div class="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p class="prefab-eyebrow">Discover inventory</p>
          <h2 class="mt-2 text-3xl font-bold tracking-tight">Homes worth coming home to.</h2>
        </div>
        <router-link
          to="/search"
          class="inline-flex h-11 items-center justify-center rounded-lg border border-border bg-card px-5 text-sm font-semibold text-primary hover:bg-muted"
        >
          Explore all homes
        </router-link>
      </div>

      <div v-if="loading" class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        <div v-for="n in 4" :key="n" class="h-80 animate-pulse rounded-xl border border-border bg-muted" />
      </div>
      <div v-else-if="listings.length === 0" class="rounded-xl border border-border bg-card p-10 text-center text-muted-foreground">
        No live listings yet.
      </div>
      <div v-else class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        <ListingCard v-for="listing in listings" :key="listing._id" :listing="listing" />
      </div>

      <section class="mt-12">
        <h2 class="mb-5 text-3xl font-bold tracking-tight">Every step of homeownership.</h2>
        <div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <div v-for="step in steps" :key="step.title" class="feature-tile">
            <h3 class="text-lg font-bold">{{ step.title }}</h3>
            <p class="mt-2 text-sm text-muted-foreground">{{ step.detail }}</p>
            <router-link
              :to="step.to"
              class="mt-4 inline-flex h-10 items-center justify-center rounded-lg border border-border bg-card px-4 text-sm font-semibold text-primary hover:bg-muted"
            >
              Explore
            </router-link>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { convex } from '@/lib/convex'
import { api } from '@/lib/convex-generated'
import { useUserStore } from '@/stores/user'
import Card from '@/components/ui/Card.vue'
import CardContent from '@/components/ui/CardContent.vue'
import ListingCard from '@/components/listings/ListingCard.vue'
import MobileExplore from '@/components/mobile/MobileExplore.vue'
import { useIsMobile } from '@/composables/useIsMobile'

const { isMobile } = useIsMobile()

const router = useRouter()
const userStore = useUserStore()

const query = ref('')
const listings = ref<any[]>([])
const loading = ref(true)

const steps = [
  { title: 'Find a Pro', detail: 'Connect with industry specialists.', to: '/pros' },
  { title: 'AssetIQ', detail: 'Your home, organized for life.', to: '/assetiq' },
  { title: 'Sell', detail: 'Reach buyers looking for factory-built homes.', to: '/sell' },
  { title: 'Insights', detail: 'Industry news and homeowner resources.', to: '/news' },
]

function goSearch() {
  router.push({
    path: '/search',
    query: { q: query.value || undefined },
  })
}

onMounted(async () => {
  try {
    listings.value = (await convex.query(api.listings.getPublicListings, { limit: 12 })) as any[]
  } catch (err) {
    console.error(err)
  } finally {
    loading.value = false
  }
})
</script>
