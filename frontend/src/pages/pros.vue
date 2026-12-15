<template>
  <div v-if="isMobile" class="px-4 pb-24 pt-4">
    <h1 class="text-2xl font-extrabold tracking-tight">Find the right expert.</h1>
    <p class="mt-2 text-sm text-muted-foreground">
      Connect with manufactured and modular housing professionals in your area.
    </p>
    <div class="m-search mt-4">
      <svg class="h-4 w-4 shrink-0 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
        <circle cx="10" cy="10" r="6" />
        <path stroke-linecap="round" d="m15 15 6 6" />
      </svg>
      <input v-model="location" placeholder="Search by city, ZIP or name" />
    </div>
    <h2 class="mt-6 text-lg font-bold">Browse professionals</h2>
    <div class="mt-3">
      <ProCategoryTiles @select="onProTile" />
    </div>
    <div v-if="category" class="m-panel mt-4 p-4">
      <h3 class="font-bold">{{ category }}</h3>
      <p class="mt-1 text-sm text-muted-foreground">{{ filtered.length }} sample matches</p>
      <div v-for="pro in organic.slice(0, 4)" :key="pro[0]" class="mt-3 border-t border-border pt-3 text-sm">
        <strong>{{ pro[0] }}</strong>
        <p class="text-muted-foreground">{{ pro[2] }} · {{ pro[3] }}</p>
      </div>
    </div>
  </div>

  <div v-else class="prefab-wrap">
    <p class="prefab-eyebrow">Find a Pro</p>
    <h1 class="mt-2 text-4xl font-extrabold tracking-tight">Find the right professional.</h1>
    <p class="mt-3 max-w-2xl text-muted-foreground">
      Search by where professionals serve, not just their office address.
    </p>

    <div class="feature-tile mt-8">
      <div class="flex flex-wrap gap-3">
        <input
          v-model="location"
          list="pro-locations"
          class="h-11 min-w-[220px] flex-1 rounded-lg border border-border bg-card px-3 text-sm"
          placeholder="City, state, ZIP or county"
        />
        <datalist id="pro-locations">
          <option v-for="loc in locationOptions" :key="loc" :value="loc" />
        </datalist>
        <select v-model="category" class="h-11 rounded-lg border border-border bg-card px-3 text-sm font-semibold">
          <option v-for="cat in categories" :key="cat" :value="cat">{{ cat }}</option>
        </select>
      </div>

      <div class="mt-4 flex flex-wrap gap-2">
        <button
          v-for="cat in categories"
          :key="cat"
          type="button"
          class="rounded-lg border px-3.5 py-2 text-sm font-semibold transition-colors"
          :class="category === cat ? 'border-primary bg-primary text-white' : 'border-border bg-card hover:bg-muted'"
          @click="category = cat; specialty = 'All specialties'"
        >
          {{ cat }}
        </button>
      </div>

      <div class="mt-4 flex flex-wrap gap-3">
        <select v-model="specialty" class="h-10 rounded-lg border border-border bg-card px-3 text-sm">
          <option>All specialties</option>
          <option v-for="s in specialties" :key="s" :value="s">{{ s }}</option>
        </select>
        <select v-model="sort" class="h-10 rounded-lg border border-border bg-card px-3 text-sm">
          <option>Best match</option>
          <option>Highest rated</option>
          <option>Fastest response</option>
          <option>Most experience</option>
        </select>
      </div>
    </div>

    <div v-if="category === 'Manufacturers / Builders'" class="feature-tile mt-6">
      <h2 class="text-xl font-bold">Factory directory</h2>
      <p class="mt-2 text-sm text-muted-foreground">Search physical locations, published service territories and state eligibility.</p>
      <router-link to="/manufacturers" class="mt-4 inline-block">
        <Button>Explore manufacturers</Button>
      </router-link>
    </div>

    <template v-else>
      <h2 class="mt-8 text-2xl font-bold">{{ filtered.length }} sample matches serving {{ location }}</h2>

      <div v-if="sponsor" class="feature-tile mt-4">
        <p class="prefab-eyebrow">Sponsored · sample placement</p>
        <h3 class="mt-2 text-lg font-bold">{{ sponsor[0] }}</h3>
        <p class="text-sm text-muted-foreground">{{ sponsor[2] }} · {{ sponsor[3] }}</p>
        <div class="mt-4 grid grid-cols-3 gap-3">
          <div class="rounded-lg bg-muted/50 p-3">
            <p class="text-xs text-muted-foreground">Rating</p>
            <p class="mt-1 text-lg font-extrabold">{{ sponsor[6] }} ★</p>
          </div>
          <div class="rounded-lg bg-muted/50 p-3">
            <p class="text-xs text-muted-foreground">Avg. response</p>
            <p class="mt-1 text-lg font-extrabold">{{ sponsor[5] }} min</p>
          </div>
          <div class="rounded-lg bg-muted/50 p-3">
            <p class="text-xs text-muted-foreground">Career transactions</p>
            <p class="mt-1 text-lg font-extrabold">{{ sponsor[7] }}</p>
          </div>
        </div>
        <router-link to="/career/public" class="mt-4 inline-block">
          <Button variant="outline">View profile</Button>
        </router-link>
      </div>

      <h3 class="mt-6 text-lg font-bold">Organic results</h3>
      <div class="mt-3 grid gap-4 lg:grid-cols-2">
        <div v-for="pro in organic" :key="pro[0]" class="feature-tile">
          <p class="prefab-eyebrow">{{ pro[1] }}</p>
          <h3 class="mt-2 text-lg font-bold">{{ pro[0] }}</h3>
          <p class="text-sm text-muted-foreground">{{ pro[2] }} · {{ pro[3] }}</p>
          <div class="mt-4 grid grid-cols-3 gap-3">
            <div class="rounded-lg bg-muted/50 p-3">
              <p class="text-xs text-muted-foreground">Rating</p>
              <p class="mt-1 text-lg font-extrabold">{{ pro[6] }} ★</p>
            </div>
            <div class="rounded-lg bg-muted/50 p-3">
              <p class="text-xs text-muted-foreground">Avg. response</p>
              <p class="mt-1 text-lg font-extrabold">{{ pro[5] }} min</p>
            </div>
            <div class="rounded-lg bg-muted/50 p-3">
              <p class="text-xs text-muted-foreground">Career transactions</p>
              <p class="mt-1 text-lg font-extrabold">{{ pro[7] }}</p>
            </div>
          </div>
          <p class="mt-3 text-sm text-muted-foreground">
            Sample service territory: {{ pro[4].split('|').slice(0, 2).join(', ') }}
          </p>
        </div>
      </div>
      <p v-if="!filtered.length" class="mt-4 text-muted-foreground">
        No matching sample profiles. Try Moncks Corner, SC or Berkeley County.
      </p>
    </template>

    <p class="mt-8 text-xs text-muted-foreground">
      Illustrative profiles, coverage, ratings and statistics. Production requires geocoding, radius, licensing and AI matching.
    </p>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import Button from '@/components/ui/Button.vue'
import ProCategoryTiles, { type ProCategory } from '@/components/mobile/ProCategoryTiles.vue'
import { useIsMobile } from '@/composables/useIsMobile'
import { proCategories, samplePros } from '@/lib/prefabSample'

const { isMobile } = useIsMobile()
const route = useRoute()

type Pro = (typeof samplePros)[number]

const categories = Object.keys(proCategories)
const location = ref('Moncks Corner, SC')
const category = ref(categories[0])
const specialty = ref('All specialties')
const sort = ref('Best match')
const locationOptions = ['Moncks Corner, SC', 'Berkeley County', '29461', 'Summerville, SC', 'Dorchester County', 'SC']

const specialties = computed(() => proCategories[category.value] ?? [])

watch(category, () => {
  specialty.value = 'All specialties'
})

const filtered = computed(() => {
  const loc = location.value.toLowerCase().trim().replace(/,.*/, '').replace('south carolina', 'sc')
  let list = samplePros.filter((r) => {
    if (r[1] !== category.value) return false
    if (specialty.value !== 'All specialties' && r[3] !== specialty.value) return false
    if (!loc) return true
    return r[4].toLowerCase().split('|').some((t) => t === loc || t.includes(loc))
  }) as Pro[]

  return [...list].sort((a, b) => {
    if (sort.value === 'Fastest response') return a[5] - b[5]
    if (sort.value === 'Highest rated') return b[6] - a[6]
    if (sort.value === 'Most experience') return b[7] - a[7]
    return 0
  })
})

const sponsor = computed(() => filtered.value.find((r) => r[0] === 'Jordan David') ?? null)
const organic = computed(() => filtered.value.filter((r) => r !== sponsor.value))

function onProTile(cat: ProCategory) {
  if (cat.category && categories.includes(cat.category)) {
    category.value = cat.category
  }
}

onMounted(() => {
  const q = route.query.category
  if (typeof q === 'string' && categories.includes(q)) {
    category.value = q
  }
})
</script>
