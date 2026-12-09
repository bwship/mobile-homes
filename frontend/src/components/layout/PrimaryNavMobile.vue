<template>
  <div class="space-y-1">
    <router-link
      v-for="item in primaryNavItems"
      :key="item.id"
      :to="item.to"
      class="block rounded-lg px-3 py-2.5 text-sm font-semibold hover:bg-muted"
      :class="isActive(item.to) ? 'text-[hsl(var(--brand-nav))]' : ''"
      @click="emit('navigate')"
    >
      {{ item.label }}
    </router-link>
    <router-link
      to="/career"
      class="mt-2 block rounded-lg border border-border px-3 py-2.5 text-sm font-semibold hover:bg-muted"
      @click="emit('navigate')"
    >
      Professional access
    </router-link>
  </div>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router'
import { primaryNavItems } from '@/lib/primaryNav'

const emit = defineEmits<{ navigate: [] }>()
const route = useRoute()

function isActive(to: string) {
  if (to === '/search') {
    return route.path === '/search' || route.path.startsWith('/listings/')
  }
  return route.path === to || route.path.startsWith(`${to}/`)
}
</script>
