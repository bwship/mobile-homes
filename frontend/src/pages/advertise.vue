<template>
  <div class="prefab-wrap">
    <p class="prefab-eyebrow">PrefabIQ</p>
    <h1 class="mt-2 text-4xl font-extrabold tracking-tight">Reach a focused audience.</h1>
    <p class="mt-3 max-w-2xl text-muted-foreground">
      Minimal, clearly labeled advertising for factory-built housing. Advertising is bundled with eligible Professional+ memberships.
    </p>
    <div class="mt-8 flex flex-wrap gap-3">
      <router-link to="/spotlight">
        <Button>Explore advertising</Button>
      </router-link>
      <router-link to="/pricing">
        <Button variant="outline">View memberships</Button>
      </router-link>
    </div>

    <div class="mt-10 grid gap-5 md:grid-cols-3">
      <div v-for="tier in tiers" :key="tier.name" class="feature-tile">
        <h3 class="text-lg font-bold">{{ tier.name }}</h3>
        <p class="mt-1 text-2xl font-extrabold tracking-tight text-primary">
          ${{ tier.monthly }}<span class="text-sm font-semibold text-muted-foreground">/mo</span>
        </p>
        <p class="mt-2 text-sm text-muted-foreground">{{ tier.detail }}</p>
      </div>
    </div>

    <div class="mt-8 rounded-lg bg-[#e8f3ef] p-4 text-sm text-[#315b50] dark:bg-primary/10 dark:text-foreground">
      Advertising tiers activate after traffic and compliance validation. No guaranteed impressions or automatic overages. Paid placement never changes organic ranking.
    </div>
  </div>
</template>

<script setup lang="ts">
import Button from '@/components/ui/Button.vue'

const tiers = [
  { name: 'Local', monthly: '19.99', detail: 'County-focused campaigns for verified service territories.' },
  { name: 'Regional', monthly: '49.99', detail: 'Broader reach across neighboring counties and metros.' },
  { name: 'Statewide', monthly: '99.99', detail: 'Full-state visibility for authorized professionals.' },
]
</script>
