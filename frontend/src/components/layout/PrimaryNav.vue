<template>
  <nav class="hidden min-w-0 flex-1 items-center lg:flex" aria-label="Primary">
    <ul class="flex flex-wrap items-center gap-1 xl:gap-2">
      <li v-for="item in primaryNavItems" :key="item.id">
        <router-link
          :to="item.to"
          class="rounded-md px-2.5 py-1.5 text-sm font-semibold transition-colors xl:px-3"
          :class="
            isActive(item.to)
              ? 'text-[hsl(var(--brand-nav))]'
              : 'text-foreground/80 hover:text-foreground'
          "
        >
          {{ item.label }}
        </router-link>
      </li>
    </ul>
  </nav>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router'
import { primaryNavItems } from '@/lib/primaryNav'

const route = useRoute()

function isActive(to: string) {
  if (to === '/search') {
    return route.path === '/search' || route.path.startsWith('/listings/')
  }
  return route.path === to || route.path.startsWith(`${to}/`)
}
</script>
