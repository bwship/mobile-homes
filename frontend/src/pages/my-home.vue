<template>
  <div class="flex min-h-[40vh] items-center justify-center px-4">
    <p class="text-sm text-muted-foreground">Redirecting…</p>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

onMounted(() => {
  router.replace('/assetiq')
})
</script>
