<template>
  <div class="prefab-wrap">
    <p class="prefab-eyebrow">Developer reference</p>
    <h1 class="mt-2 text-4xl font-extrabold tracking-tight">Full vision. Sequenced delivery.</h1>
    <div class="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      <div v-for="phase in phases" :key="phase.title" class="feature-tile">
        <h3 class="text-lg font-bold">{{ phase.title }}</h3>
        <p class="mt-2 text-sm text-muted-foreground">{{ phase.detail }}</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const phases = [
  {
    title: '01 Foundation',
    detail: 'Accounts, permissions, listings, geographic service territories, search, messaging, billing, advertising infrastructure, admin.',
  },
  {
    title: '02 Launch',
    detail: 'Individual Professional+, free organization claims, AssetIQ, contractor quotes; go live after acceptance.',
  },
  {
    title: '03 Growth',
    detail: 'Acquire users, verify transactions, improve retention and launch Spotlight after traffic and legal validation.',
  },
  {
    title: '04 Connectivity',
    detail: 'Corporate subscriptions and authorized CRM, lender, carrier and enterprise integrations after demonstrated adoption.',
  },
  {
    title: '05 Intelligence',
    detail: 'Validated valuations and market analytics only after sufficient data.',
  },
]
</script>
