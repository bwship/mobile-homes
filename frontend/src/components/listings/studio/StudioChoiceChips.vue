<template>
  <div>
    <h3 v-if="title" class="studio-subhead">{{ title }}</h3>
    <div class="flex flex-wrap gap-1.5">
      <button
        v-for="opt in options"
        :key="opt"
        type="button"
        class="studio-chip"
        :class="isOn(opt) && 'studio-chip-on'"
        @click="toggle(opt)"
      >
        {{ opt }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  title?: string
  options: string[]
  modelValue: string | string[]
  multiple?: boolean
}>()

const emit = defineEmits<{ 'update:modelValue': [string | string[]] }>()

function isOn(opt: string) {
  if (props.multiple) {
    return Array.isArray(props.modelValue) && props.modelValue.includes(opt)
  }
  return props.modelValue === opt
}

function toggle(opt: string) {
  if (props.multiple) {
    const cur = Array.isArray(props.modelValue) ? [...props.modelValue] : []
    const next = cur.includes(opt) ? cur.filter((x) => x !== opt) : [...cur, opt]
    emit('update:modelValue', next)
  } else {
    emit('update:modelValue', props.modelValue === opt ? '' : opt)
  }
}
</script>