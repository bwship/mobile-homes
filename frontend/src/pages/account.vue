<template>
  <div class="px-4 pb-24 pt-4 lg:hidden">
    <h1 class="text-2xl font-extrabold tracking-tight">Your account</h1>
    <p class="mt-1 text-sm text-muted-foreground">Personal workspace</p>

    <button type="button" class="m-btn-primary mt-5" @click="goCreateListing">Create a listing</button>

    <div class="mt-6">
      <template v-if="userStore.user">
        <button type="button" class="m-menu" @click="router.push('/favorites')">
          <span class="flex-1">Saved homes</span>
          <span class="text-muted-foreground">›</span>
        </button>
        <button type="button" class="m-menu" @click="inboxStore.open('messages')">
          <span class="flex-1">Messages</span>
          <span class="text-muted-foreground">›</span>
        </button>
        <button type="button" class="m-menu" @click="inboxStore.open('notifications')">
          <span class="flex-1">Notifications</span>
          <span class="text-muted-foreground">›</span>
        </button>
        <button type="button" class="m-menu" @click="notice('Saved searches')">
          <span class="flex-1">Saved searches</span>
          <span class="text-muted-foreground">›</span>
        </button>
        <button
          v-if="userStore.user.organizationId"
          type="button"
          class="m-menu"
          @click="router.push(`/dealers/${userStore.user.organizationId}?tab=listings`)"
        >
          <span class="flex-1">My listings</span>
          <span class="text-muted-foreground">›</span>
        </button>
        <button type="button" class="m-menu" @click="router.push('/profile')">
          <span class="flex-1">Profile</span>
          <span class="text-muted-foreground">›</span>
        </button>
        <button
          v-if="userStore.canAccessAdmin"
          type="button"
          class="m-menu"
          @click="router.push('/career')"
        >
          <span class="flex-1">Professional+ dashboard</span>
          <span class="text-muted-foreground">›</span>
        </button>
      </template>
      <template v-else>
        <button type="button" class="m-menu" @click="router.push('/login')">
          <span class="flex-1">Log in</span>
          <span class="text-muted-foreground">›</span>
        </button>
        <button type="button" class="m-menu" @click="router.push('/signup')">
          <span class="flex-1">Sign up</span>
          <span class="text-muted-foreground">›</span>
        </button>
      </template>

      <p class="mt-6 text-xs font-bold uppercase tracking-wider text-muted-foreground">For business</p>
      <button type="button" class="m-menu" @click="router.push('/sell')">
        <span class="flex-1">Sell on PrefabIQ</span>
        <span class="text-muted-foreground">›</span>
      </button>
      <button type="button" class="m-menu" @click="router.push('/advertise')">
        <span class="flex-1">Advertise</span>
        <span class="text-muted-foreground">›</span>
      </button>
      <button type="button" class="m-menu" @click="router.push('/pricing')">
        <span class="flex-1">Pricing</span>
        <span class="text-muted-foreground">›</span>
      </button>

      <p class="mt-6 text-xs font-bold uppercase tracking-wider text-muted-foreground">Resources</p>
      <button type="button" class="m-menu" @click="router.push('/news')">
        <span class="flex-1">Insights & resources</span>
        <span class="text-muted-foreground">›</span>
      </button>

      <p class="mt-6 text-xs font-bold uppercase tracking-wider text-muted-foreground">Settings</p>
      <div class="flex items-center justify-between border-b border-border py-4">
        <span class="text-sm font-semibold">Theme</span>
        <ThemeToggle />
      </div>
      <button v-if="userStore.user" type="button" class="m-menu border-0 text-destructive" @click="doLogout">
        <span class="flex-1">Log out</span>
      </button>
    </div>

    <p v-if="toast" class="m-notice mt-4">{{ toast }}</p>
  </div>

  <div class="hidden lg:block">
    <div class="prefab-wrap py-12">
      <p class="text-muted-foreground">Account menu is optimized for mobile. Use the top navigation on desktop.</p>
      <router-link to="/profile" class="mt-4 inline-block text-primary font-semibold">Go to profile →</router-link>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import ThemeToggle from '@/components/layout/ThemeToggle.vue'
import { useAuthStore } from '@/stores/auth'
import { useInboxStore } from '@/stores/inbox'
import { useUserStore } from '@/stores/user'

const router = useRouter()
const userStore = useUserStore()
const inboxStore = useInboxStore()
const authStore = useAuthStore()
const toast = ref('')

function goCreateListing() {
  if (!userStore.user) {
    void router.push({ path: '/login', query: { redirect: '/listings/new' } })
    return
  }
  const orgId = userStore.user.organizationId
  if (orgId && (userStore.isDealer || userStore.canAccessAdmin)) {
    const q = userStore.canAccessAdmin ? `?organizationId=${orgId}` : ''
    void router.push(`/listings/new${q}`)
    return
  }
  void router.push('/sell')
}

function notice(msg: string) {
  toast.value = `${msg} — coming soon.`
}

async function doLogout() {
  await authStore.logout()
  void router.push('/search')
}
</script>