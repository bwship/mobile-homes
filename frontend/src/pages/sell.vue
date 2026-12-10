<template>
  <div class="prefab-wrap">
    <p class="prefab-eyebrow">PrefabIQ</p>
    <h1 class="mt-2 max-w-2xl text-4xl font-extrabold tracking-tight">Reach the right buyers.</h1>
    <p class="mt-3 max-w-2xl text-muted-foreground">
      Five active listings free. Actual home photos and seller verification required.
    </p>
    <div class="mt-8 flex flex-wrap gap-3">
      <Button @click="goCreate">Create listing</Button>
      <router-link to="/advertise">
        <Button variant="outline">Advertise with us</Button>
      </router-link>
    </div>
    <div class="mt-10 grid gap-5 sm:grid-cols-3">
      <div class="feature-tile">
        <h3 class="font-bold">Free to start</h3>
        <p class="mt-2 text-sm text-muted-foreground">First 5 active listings free. Extra listings $4.99/month or 5 for $19.99/month.</p>
      </div>
      <div class="feature-tile">
        <h3 class="font-bold">Verified sellers</h3>
        <p class="mt-2 text-sm text-muted-foreground">Dealer accounts are reviewed before inventory goes live on PrefabIQ.</p>
      </div>
      <div class="feature-tile">
        <h3 class="font-bold">Real photography</h3>
        <p class="mt-2 text-sm text-muted-foreground">Listings need actual home photos — no stock placeholders on live inventory.</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import Button from '@/components/ui/Button.vue'

const router = useRouter()
const userStore = useUserStore()

function goCreate() {
  const orgId = userStore.user?.organizationId
  if (orgId && (userStore.isDealer || userStore.isAdmin || userStore.canAccessAdmin)) {
    const q = userStore.canAccessAdmin ? `?organizationId=${orgId}` : ''
    router.push(`/listings/new${q}`)
    return
  }
  if (userStore.user) {
    router.push('/manage-listings')
    return
  }
  router.push({ path: '/signup', query: { role: 'SELLER' } })
}
</script>
