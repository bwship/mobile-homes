<template>
  <div class="prefab-wrap">
    <p class="prefab-eyebrow">Professional+ / Spotlight</p>
    <h1 class="mt-2 text-4xl font-extrabold tracking-tight">Reach your verified market.</h1>
    <p class="mt-3 max-w-2xl text-muted-foreground">
      Advertising is bundled with eligible memberships. Phase 3 activation only after traffic and compliance review.
    </p>
    <router-link to="/pricing" class="mt-6 inline-block">
      <Button variant="outline">Change profession or plan</Button>
    </router-link>

    <div class="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
      <div
        v-for="(plan, index) in plans"
        :key="plan[0]"
        class="feature-tile"
        :class="index === selectedIndex && 'ring-2 ring-[hsl(var(--brand-iq))]'"
      >
        <h3 class="font-bold">{{ plan[0] }}</h3>
        <p class="mt-1 text-2xl font-extrabold">{{ money(plan[1]) }}/mo</p>
        <p class="mt-2 text-sm text-muted-foreground">{{ plan[2] }}</p>
        <Button class="mt-4" variant="outline" @click="selectedIndex = index">Select</Button>
      </div>
    </div>

    <div class="feature-tile mt-8">
      <h2 class="text-2xl font-bold">Campaign preview · {{ memberRole }}</h2>
      <p class="mt-2 text-sm text-muted-foreground">
        {{ selected[2] }} · {{ selected[3].toLocaleString() }} monthly paid impressions · {{ selected[4] }} active campaigns
      </p>
      <label class="mt-4 block text-sm font-semibold">
        Requested territory
        <input
          v-model="territory"
          class="mt-2 flex h-11 w-full max-w-md rounded-lg border border-border bg-card px-3 text-sm font-normal"
        />
      </label>
      <p class="mt-3 text-sm text-muted-foreground">
        Territory input is illustrative; production must enforce verified state/county eligibility and plan limits.
      </p>
      <Button class="mt-4" variant="outline" @click="notice = true">Preview campaign</Button>
      <p class="mt-3 text-sm text-muted-foreground">
        Maximum two clearly labeled paid placements per results page; rotate eligible campaigns, no duplicate profiles.
      </p>
      <p v-if="notice" class="mt-4 rounded-lg bg-[#e8f3ef] p-3 text-sm text-[#315b50] dark:bg-primary/10 dark:text-foreground">
        Campaign preview only — no billing or delivery.
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import Button from '@/components/ui/Button.vue'
import { individualPlans, money } from '@/lib/prefabSample'

const memberRole = ref('Home consultant')
const selectedIndex = ref(1)
const territory = ref('South Carolina')
const notice = ref(false)
const plans = computed(() => individualPlans[memberRole.value] ?? [])
const selected = computed(() => plans.value[Math.min(selectedIndex.value, plans.value.length - 1)])
</script>
