<template>
  <div class="flex min-h-[640px] flex-col lg:flex-row">
    <aside class="bg-[hsl(var(--brand-ink))] px-4 py-7 text-white lg:w-[220px] lg:shrink-0">
      <p class="prefab-eyebrow text-[hsl(var(--brand-iq))]">AssetIQ</p>
      <h2 class="mt-2 text-lg font-bold">My home</h2>
      <nav class="mt-4 flex flex-wrap gap-1 lg:flex-col">
        <button
          v-for="t in tabs"
          :key="t"
          type="button"
          class="rounded-lg px-3 py-2.5 text-left text-sm font-semibold transition-colors"
          :class="tab === t ? 'bg-primary text-white' : 'text-[#b9ceca] hover:bg-white/5'"
          @click="tab = t"
        >
          {{ t }}
        </button>
      </nav>
    </aside>

    <section class="min-w-0 flex-1 p-6 md:p-8">
      <p class="prefab-eyebrow">Digital Home Passport</p>
      <h1 class="mt-2 text-3xl font-bold tracking-tight">{{ tab }}</h1>

      <div v-if="tab === 'Overview'" class="mt-6 grid gap-4 sm:grid-cols-3">
        <div v-for="stat in overviewStats" :key="stat.label" class="feature-tile">
          <p class="text-sm text-muted-foreground">{{ stat.label }}</p>
          <p class="mt-1 text-3xl font-extrabold tracking-tight">{{ stat.value }}</p>
        </div>
      </div>

      <div v-else-if="tab === 'Documents'" class="feature-tile mt-6">
        <h3 class="font-bold">Title · Data plate · Sales agreement · Permits · HUD labels</h3>
        <p class="mt-2 text-sm text-muted-foreground">Upload is preview-only in this build.</p>
        <Button class="mt-4" variant="outline" @click="previewNotice = 'Upload document'">Upload document</Button>
      </div>

      <div v-else-if="tab === 'Value & equity'" class="feature-tile mt-6">
        <h3 class="font-bold">PrefabIQ Home Value</h3>
        <p class="mt-2 text-sm text-muted-foreground">
          Coming later — sufficient verified market data required. No live estimate or equity calculation yet.
        </p>
      </div>

      <div v-else class="feature-tile mt-6">
        <h3 class="font-bold">{{ tab }} management</h3>
        <p class="mt-2 text-sm text-muted-foreground">Sample workflow for authorized homeowners.</p>
        <Button class="mt-4" variant="outline" @click="previewNotice = tab">Open workflow</Button>
      </div>

      <div class="feature-tile mt-8">
        <h3 class="font-bold">Your home · sample passport</h3>
        <p class="mt-2 text-sm text-muted-foreground">
          2025 · Manufactured · Home only. All financial values are illustrative.
        </p>
        <div class="mt-4 flex flex-wrap gap-2">
          <Button
            v-for="action in homeActions"
            :key="action"
            variant="outline"
            size="sm"
            @click="previewNotice = action"
          >
            {{ action }}
          </Button>
        </div>
      </div>

      <p v-if="previewNotice" class="mt-4 rounded-lg bg-[#e8f3ef] p-3 text-sm text-[#315b50] dark:bg-primary/10 dark:text-foreground">
        Preview only — “{{ previewNotice }}” does not transmit information yet.
      </p>

      <p v-if="userStore.user" class="mt-6 text-sm text-muted-foreground">
        Signed in as {{ userStore.user.email }}. Full passport storage arrives in a later release.
      </p>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useUserStore } from '@/stores/user'
import Button from '@/components/ui/Button.vue'

const userStore = useUserStore()
const tabs = ['Overview', 'Documents', 'Financing', 'Insurance', 'Value & equity'] as const
const tab = ref<(typeof tabs)[number]>('Overview')
const previewNotice = ref('')

const overviewStats = [
  { label: 'Recorded purchase price', value: '$189,900' },
  { label: 'Loan balance', value: '$142,000' },
  { label: 'Current market value', value: 'Not available' },
]

const homeActions = ['Request insurance quote', 'Trade-in value', 'Sell my home', 'Share passport']
</script>
