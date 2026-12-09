<template>
  <div class="prefab-wrap">
    <p class="prefab-eyebrow">Find a Pro / Manufacturers & Builders</p>
    <h1 class="mt-2 text-4xl font-extrabold tracking-tight">Discover the factories behind your home.</h1>
    <p class="mt-3 max-w-2xl text-muted-foreground">
      National brands, regional builders and independent manufacturers. Select the state you want to serve.
    </p>

    <div class="feature-tile mt-8">
      <div class="mb-4 flex flex-wrap items-center justify-between gap-3">
        <strong>Explore by state</strong>
        <span class="text-sm text-muted-foreground">{{ factories.length }} preliminary records</span>
      </div>
      <div class="grid grid-cols-[repeat(auto-fit,minmax(45px,1fr))] gap-1.5">
        <button
          v-for="st in states"
          :key="st"
          type="button"
          class="rounded-lg px-2 py-2 text-xs font-semibold transition-colors"
          :class="stateFilter === st ? 'bg-primary text-white' : 'border border-border bg-card text-primary hover:bg-muted'"
          @click="stateFilter = st; selected = -1"
        >
          {{ st }}
        </button>
      </div>
      <div class="mt-4 flex flex-wrap gap-3">
        <select v-model="parentFilter" class="h-10 rounded-lg border border-border bg-card px-3 text-sm">
          <option>All</option>
          <option>Clayton</option>
          <option>Cavco</option>
          <option>Champion</option>
          <option>Other / ownership pending</option>
        </select>
        <input
          v-model="query"
          class="h-10 min-w-[200px] flex-1 rounded-lg border border-border bg-card px-3 text-sm"
          placeholder="Factory, brand or city"
        />
      </div>
      <p class="mt-3 text-sm text-muted-foreground">
        Physical location is not proof of delivery or building approval. Coverage and operating status require verification.
      </p>
    </div>

    <h2 class="mt-8 text-2xl font-bold">{{ filtered.length }} matching records</h2>
    <p v-if="!filtered.length" class="mt-2 text-muted-foreground">
      No confirmed matches in this prototype. Unknown coverage does not mean a factory cannot serve this state.
    </p>
    <div class="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <div v-for="(factory, index) in filtered" :key="factory[0] + factory[1]" class="feature-tile">
        <p class="prefab-eyebrow">{{ factory[3] }}</p>
        <h3 class="mt-2 text-lg font-bold">{{ factory[0] }}</h3>
        <p class="text-sm text-muted-foreground">{{ factory[1] }}, {{ factory[2] }}</p>
        <p class="mt-2 text-sm text-muted-foreground">
          {{
            stateFilter !== 'All' && factory[2] === stateFilter
              ? `Physical location in ${stateFilter}`
              : 'Delivery / building eligibility unconfirmed'
          }}
        </p>
        <Button class="mt-4" variant="outline" size="sm" @click="selected = index">View factory</Button>
        <div v-if="selected === index" class="mt-4 border-t border-border pt-4 text-sm text-muted-foreground">
          <p>Unclaimed preliminary profile · operating status pending</p>
          <p class="mt-2">Models, factory options, representatives, retailer network and approvals: awaiting verification.</p>
          <Button class="mt-3" size="sm" @click="notice = true">Claim this factory</Button>
        </div>
      </div>
    </div>

    <p v-if="notice" class="mt-4 rounded-lg bg-[#e8f3ef] p-3 text-sm text-[#315b50] dark:bg-primary/10 dark:text-foreground">
      Factory claim — verification required. Preview only; nothing is submitted yet.
    </p>
    <p class="mt-8 text-xs text-muted-foreground">
      Seed data from prior research; not a complete or verified census.
    </p>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import Button from '@/components/ui/Button.vue'
import { factories } from '@/lib/prefabSample'

const usStates = 'AL AK AZ AR CA CO CT DE FL GA HI ID IL IN IA KS KY LA ME MD MA MI MN MS MO MT NE NV NH NJ NM NY NC ND OH OK OR PA RI SC SD TN TX UT VT VA WA WV WI WY'.split(' ')
const states = ['All', ...usStates]
const stateFilter = ref('NC')
const parentFilter = ref('All')
const query = ref('')
const selected = ref(-1)
const notice = ref(false)

const filtered = computed(() =>
  factories.filter((row) => {
    if (parentFilter.value !== 'All' && row[3] !== parentFilter.value) return false
    if (stateFilter.value !== 'All' && row[2] !== stateFilter.value) return false
    if (!query.value.trim()) return true
    return row.join(' ').toLowerCase().includes(query.value.toLowerCase())
  }),
)
</script>
