<template>
  <div class="prefab-wrap">
    <p class="prefab-eyebrow">PrefabIQ</p>
    <h1 class="mt-2 text-4xl font-extrabold tracking-tight">Industry news & resources</h1>
    <p class="mt-3 max-w-2xl text-muted-foreground">
      Market updates, buyer guides and industry insights for manufactured and modular housing.
    </p>

    <div class="mt-10 grid gap-5 md:grid-cols-3">
      <article v-for="post in posts" :key="post.title" class="feature-tile">
        <span class="prefab-tag">{{ post.tag }}</span>
        <h2 class="mt-3 text-lg font-bold">{{ post.title }}</h2>
        <p class="mt-2 text-sm text-muted-foreground">{{ post.blurb }}</p>
        <p class="mt-4 text-xs text-muted-foreground">Coming soon · sample preview</p>
      </article>
    </div>
  </div>
</template>

<script setup lang="ts">
const posts = [
  {
    tag: 'Buyer guide',
    title: 'How to compare factory-built homes',
    blurb: 'What to look for in floor plans, wind zones, and delivery & setup costs.',
  },
  {
    tag: 'Market',
    title: 'Land-home packages vs leased lots',
    blurb: 'A plain-language overview of ownership structures shoppers run into most often.',
  },
  {
    tag: 'Industry',
    title: 'Why photography standards matter',
    blurb: 'PrefabIQ requires real home photos so buyers can trust what they see online.',
  },
]
</script>
