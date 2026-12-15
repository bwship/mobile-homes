<template>
  <div v-if="isMobile" class="px-4 pb-24 pt-4 lg:hidden">
    <div class="m-hero">
      <small class="text-[11px] font-semibold uppercase tracking-wider text-primary-foreground/70">
        Your digital home passport
      </small>
      <h1 class="mt-2 text-[26px] font-extrabold text-primary-foreground">
        Asset<span class="text-[#10b981]">IQ</span>
      </h1>
      <p class="mt-2">Your home. Your records. Your future.</p>
    </div>
    <div v-if="!registered" class="py-10 text-center">
      <h2 class="text-lg font-bold">Register your home</h2>
      <p class="mt-2 text-sm text-muted-foreground">
        Keep your home information together in one secure place.
      </p>
      <button type="button" class="m-btn-primary mt-4" @click="registered = true">+ Add my home</button>
    </div>
    <div v-else class="m-panel p-4 text-sm font-semibold">My home — passport draft</div>
    <div class="mt-4 grid grid-cols-2 gap-2.5">
      <button
        v-for="tile in mobileTiles"
        :key="tile.label"
        type="button"
        class="m-tile"
        @click="setMobileTab(tile.tab)"
      >
        <strong class="text-sm">{{ tile.label }}</strong>
      </button>
    </div>
    <div class="m-panel mt-4 p-4">
      <strong>AssetIQ+</strong>
      <p class="mt-1 text-xs text-muted-foreground">Premium homeowner tools · proposed membership</p>
      <button type="button" class="m-btn-secondary mt-3" @click="previewNotice = 'AssetIQ+'">
        Explore membership
      </button>
    </div>
    <p v-if="previewNotice" class="m-notice">{{ previewNotice }} — preview only.</p>
  </div>

  <div class="assetiq-page" :class="isMobile && 'hidden lg:grid'">
    <aside class="assetiq-side">
      <div>
        <p class="prefab-eyebrow text-[hsl(var(--brand-iq))]">AssetIQ</p>
        <h2 class="mt-2 text-xl font-extrabold tracking-tight text-white">My home</h2>
        <p class="mt-2 text-sm leading-relaxed text-[#9bb5b1]">
          Private digital passport for ownership records, coverage and equity.
        </p>
      </div>

      <nav class="mt-8 flex gap-1 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0">
        <button
          v-for="item in tabs"
          :key="item.id"
          type="button"
          class="assetiq-nav-btn whitespace-nowrap"
          :class="tab === item.id ? 'assetiq-nav-btn-active' : ''"
          @click="tab = item.id"
        >
          {{ item.label }}
        </button>
      </nav>

      <div class="mt-auto hidden rounded-xl border border-white/10 bg-white/5 p-4 lg:block">
        <p class="text-xs font-bold uppercase tracking-[0.12em] text-[hsl(var(--brand-iq))]">Sample passport</p>
        <p class="mt-2 text-sm font-semibold text-white">2025 Manufactured</p>
        <p class="mt-1 text-xs leading-relaxed text-[#9bb5b1]">Home only · Illustrative values</p>
      </div>
    </aside>

    <section class="assetiq-main">
      <div class="assetiq-hero">
        <div>
          <p class="prefab-eyebrow">Digital Home Passport</p>
          <h1 class="mt-2 text-3xl font-extrabold tracking-tight md:text-4xl">{{ currentTab.label }}</h1>
          <p class="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
            {{ currentTab.description }}
          </p>
        </div>
        <div class="assetiq-hero-meta">
          <span class="prefab-tag">Preview</span>
          <p class="text-sm text-muted-foreground">Values shown are sample data</p>
        </div>
      </div>

      <div v-if="tab === 'Overview'" class="space-y-6">
        <div class="grid gap-4 sm:grid-cols-3">
          <div v-for="stat in overviewStats" :key="stat.label" class="assetiq-stat">
            <p class="text-xs font-bold uppercase tracking-[0.08em] text-muted-foreground">{{ stat.label }}</p>
            <p class="mt-3 text-3xl font-extrabold tracking-tight">{{ stat.value }}</p>
            <p class="mt-2 text-sm text-muted-foreground">{{ stat.hint }}</p>
          </div>
        </div>

        <div class="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
          <div class="assetiq-panel">
            <div class="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 class="text-lg font-bold">Your home</h3>
                <p class="mt-1 text-sm text-muted-foreground">
                  2025 · Manufactured · Home only
                </p>
              </div>
              <span class="rounded-md bg-[#e8f3ef] px-2.5 py-1 text-xs font-bold text-[#315b50] dark:bg-primary/15 dark:text-foreground">
                Passport ready
              </span>
            </div>

            <dl class="mt-6 grid gap-4 sm:grid-cols-2">
              <div v-for="detail in homeDetails" :key="detail.label" class="rounded-xl bg-muted/40 px-4 py-3">
                <dt class="text-xs font-bold uppercase tracking-[0.08em] text-muted-foreground">{{ detail.label }}</dt>
                <dd class="mt-1 text-sm font-semibold">{{ detail.value }}</dd>
              </div>
            </dl>
          </div>

          <div class="assetiq-panel">
            <h3 class="text-lg font-bold">Quick actions</h3>
            <p class="mt-1 text-sm text-muted-foreground">Preview workflows for later release.</p>
            <div class="mt-5 grid gap-2">
              <button
                v-for="action in homeActions"
                :key="action"
                type="button"
                class="assetiq-action"
                @click="previewNotice = action"
              >
                <span>{{ action }}</span>
                <span aria-hidden="true" class="text-muted-foreground">→</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div v-else-if="tab === 'Documents'" class="assetiq-panel space-y-5">
        <div>
          <h3 class="text-lg font-bold">Ownership documents</h3>
          <p class="mt-1 text-sm text-muted-foreground">
            Title, data plate, sales agreement, permits and HUD labels will live here.
          </p>
        </div>
        <ul class="divide-y divide-border rounded-xl border border-border">
          <li
            v-for="doc in documents"
            :key="doc"
            class="flex items-center justify-between gap-3 px-4 py-3 text-sm"
          >
            <span class="font-medium">{{ doc }}</span>
            <span class="text-xs font-semibold uppercase tracking-[0.08em] text-muted-foreground">Pending</span>
          </li>
        </ul>
        <Button variant="outline" @click="previewNotice = 'Upload document'">Upload document</Button>
      </div>

      <div v-else-if="tab === 'Value & equity'" class="assetiq-panel">
        <h3 class="text-lg font-bold">PrefabIQ Home Value</h3>
        <p class="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          Coming later — enough verified market data is required before we show a live estimate or equity calculation.
        </p>
        <div class="mt-6 grid gap-3 sm:grid-cols-3">
          <div v-for="item in valuePlaceholders" :key="item" class="rounded-xl border border-dashed border-border px-4 py-5 text-center">
            <p class="text-sm font-semibold text-muted-foreground">{{ item }}</p>
          </div>
        </div>
      </div>

      <div v-else class="assetiq-panel">
        <h3 class="text-lg font-bold">{{ currentTab.label }} management</h3>
        <p class="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          {{ currentTab.description }}
        </p>
        <Button class="mt-5" variant="outline" @click="previewNotice = currentTab.label">
          Open workflow
        </Button>
      </div>

      <p
        v-if="previewNotice"
        class="mt-6 rounded-xl bg-[#e8f3ef] px-4 py-3 text-sm text-[#315b50] dark:bg-primary/10 dark:text-foreground"
      >
        Preview only — “{{ previewNotice }}” does not transmit information yet.
      </p>

      <p v-if="userStore.user" class="mt-6 text-sm text-muted-foreground">
        Signed in as {{ userStore.user.email }}. Full passport storage arrives in a later release.
      </p>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useUserStore } from '@/stores/user'
import Button from '@/components/ui/Button.vue'
import { useIsMobile } from '@/composables/useIsMobile'

const { isMobile } = useIsMobile()
const registered = ref(false)
const userStore = useUserStore()

const tabs = [
  {
    id: 'Overview',
    label: 'Overview',
    description: 'A single place for purchase, loan and market context on your factory-built home.',
  },
  {
    id: 'Documents',
    label: 'Documents',
    description: 'Keep title, data plate, agreements and permits together for the life of the home.',
  },
  {
    id: 'Financing',
    label: 'Financing',
    description: 'Track loan balance, payment history and refinance options when they become available.',
  },
  {
    id: 'Insurance',
    label: 'Insurance',
    description: 'Store coverage details and request quotes without leaving your passport.',
  },
  {
    id: 'Value & equity',
    label: 'Value & equity',
    description: 'See how recorded cost, loan balance and market value relate over time.',
  },
] as const

type TabId = (typeof tabs)[number]['id']

const tab = ref<TabId>('Overview')
const previewNotice = ref('')

const currentTab = computed(() => tabs.find((item) => item.id === tab.value) ?? tabs[0])

const overviewStats = [
  { label: 'Recorded purchase price', value: '$189,900', hint: 'From sample closing package' },
  { label: 'Loan balance', value: '$142,000', hint: 'Illustrative remaining principal' },
  { label: 'Current market value', value: 'Not available', hint: 'Needs verified comps' },
]

const homeDetails = [
  { label: 'Home type', value: 'Manufactured' },
  { label: 'Year', value: '2025' },
  { label: 'Scope', value: 'Home only' },
  { label: 'Status', value: 'Sample passport' },
]

const homeActions = ['Request insurance quote', 'Trade-in value', 'Sell my home', 'Share passport']
const documents = ['Title', 'Data plate', 'Sales agreement', 'Permits', 'HUD labels']
const valuePlaceholders = ['Estimated value', 'Equity position', 'Market trend']

const mobileTiles: { label: string; tab: TabId }[] = [
  { label: 'Home documents', tab: 'Documents' },
  { label: 'Financing', tab: 'Financing' },
  { label: 'Insurance', tab: 'Insurance' },
  { label: 'Maintenance', tab: 'Overview' },
  { label: 'Home value', tab: 'Value & equity' },
  { label: 'Trade or sell', tab: 'Overview' },
]

function setMobileTab(id: TabId) {
  tab.value = id
  previewNotice.value = `Opened ${id}`
}
</script>
