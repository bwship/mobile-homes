<template>
  <div class="grid grid-cols-2 gap-2.5">
    <button
      v-for="cat in categories"
      :key="cat.label"
      type="button"
      class="m-tile"
      @click="onSelect(cat)"
    >
      <svg class="h-6 w-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.7">
        <path stroke-linecap="round" :d="cat.iconPath" />
      </svg>
      <strong class="mt-2 block text-sm text-foreground">{{ cat.label }}</strong>
      <small class="mt-1 block text-[11px] leading-snug text-muted-foreground">{{ cat.detail }}</small>
    </button>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'

export type ProCategory = {
  label: string
  detail: string
  iconPath?: string
  route?: string
  category?: string
}

const props = defineProps<{
  categories?: ProCategory[]
}>()

const emit = defineEmits<{ select: [ProCategory] }>()
const router = useRouter()

const defaultCategories: ProCategory[] = [
  { label: 'Home Consultants', detail: 'Find your local expert', category: 'Dealers / Retailers' },
  { label: 'Lenders', detail: 'Explore financing', category: 'Lenders' },
  { label: 'Insurance', detail: 'Protect your home', category: 'Insurance' },
  { label: 'Contractors', detail: 'Develop your property', category: 'Contractors' },
  { label: 'Realtors', detail: 'Find land and homes', category: 'Realtors' },
  { label: 'Manufacturers', detail: 'Explore factories', route: '/manufacturers' },
  { label: 'Communities', detail: 'Find your community', category: 'Communities / Parks' },
]

const categories = props.categories ?? defaultCategories

function onSelect(cat: ProCategory) {
  emit('select', cat)
  if (cat.route) {
    void router.push(cat.route)
    return
  }
  void router.push({
    path: '/pros',
    query: cat.category ? { category: cat.category } : {},
  })
}
</script>