<template>
  <component
    :is="to ? 'router-link' : 'div'"
    v-bind="to ? { to } : {}"
    class="inline-flex min-w-0 items-center"
    :class="[to && 'transition-opacity hover:opacity-90', badge && 'rounded-2xl bg-card px-3 py-2 shadow-sm ring-1 ring-border']"
    :aria-label="to ? 'PrefabIQ home' : undefined"
  >
    <span
      class="truncate font-extrabold leading-none"
      :class="[wordmarkClass, inverted ? 'text-white' : 'text-[hsl(var(--brand-ink))]']"
      style="letter-spacing: -0.08em"
    >
      prefab<span class="text-[hsl(var(--brand-iq))]">iq</span>
    </span>
  </component>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    to?: string
    size?: 'sm' | 'md' | 'lg'
    showWordmark?: boolean
    tagline?: string | false
    /** Extra border for auth badge overlap on gradient header */
    badge?: boolean
    /** White "prefab" for dark backgrounds */
    inverted?: boolean
  }>(),
  {
    size: 'md',
    showWordmark: true,
    tagline: false,
    badge: false,
    inverted: false,
  },
)

const wordmarkClass = computed(() => {
  if (props.size === 'lg') return 'text-[34px]'
  if (props.size === 'sm') return 'text-xl'
  return 'text-[28px] sm:text-[32px]'
})
</script>
