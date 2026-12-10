<template>
  <div>
    <h3 v-if="title" class="studio-subhead">{{ title }}</h3>
    <div class="grid gap-2 sm:grid-cols-2">
      <button
        v-for="tile in tiles"
        :key="tile.value"
        type="button"
        class="studio-tile text-left"
        :class="modelValue === tile.value && 'studio-tile-on'"
        @click="emit('update:modelValue', tile.value)"
      >
        <strong class="block text-sm text-foreground">{{ tile.label ?? tile.value }}</strong>
        <span v-if="tile.description" class="mt-1 block text-[11px] leading-snug text-muted-foreground">
          {{ tile.description }}
        </span>
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  title?: string
  tiles: { value: string; label?: string; description?: string }[]
  modelValue: string
}>()

const emit = defineEmits<{ 'update:modelValue': [string] }>()
</script>