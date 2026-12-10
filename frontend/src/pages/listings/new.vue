<template>
  <ListingStudio v-if="ready" :organization-id="organizationId" />
  <div v-else class="flex flex-1 items-center justify-center p-8 text-sm text-muted-foreground">Loading…</div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import ListingStudio from '@/components/listings/studio/ListingStudio.vue'
import { useUserStore } from '@/stores/user'

const route = useRoute()
const router = useRouter()
const userStore = useUserStore()
const ready = ref(false)

const organizationId = computed(() => {
  const q = route.query.organizationId
  return typeof q === 'string' ? q : null
})

onMounted(() => {
  const user = userStore.user
  if (!user) {
    router.replace({ path: '/login', query: { redirect: route.fullPath } })
    return
  }
  if (!user.isApproved && !userStore.canAccessAdmin) {
    router.replace('/sell')
    return
  }
  if (!user.organizationId && !organizationId.value && !userStore.canAccessAdmin) {
    router.replace('/sell')
    return
  }
  ready.value = true
})
</script>

<route lang="yaml">
meta:
  layout: default
</route>