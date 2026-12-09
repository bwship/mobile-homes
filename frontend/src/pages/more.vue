<template>
  <div class="prefab-wrap pb-8">
    <div class="flex items-start justify-between gap-4">
      <div>
        <p class="prefab-eyebrow">PrefabIQ</p>
        <h1 class="mt-2 text-4xl font-extrabold tracking-tight">More</h1>
        <p class="mt-2 max-w-xl text-muted-foreground">
          Explore the rest of the platform — same destinations as the desktop menu.
        </p>
      </div>
      <ThemeToggle />
    </div>

    <section class="mt-8">
      <h2 class="text-lg font-bold">Browse</h2>
      <div class="mt-4 grid gap-3 sm:grid-cols-2">
        <router-link
          v-for="item in primaryNavItems"
          :key="item.id"
          :to="item.to"
          class="more-link"
          :class="isActive(item.to) && 'more-link-active'"
        >
          <div>
            <p class="font-bold">{{ item.label }}</p>
            <p class="mt-1 text-sm text-muted-foreground">{{ item.detail }}</p>
          </div>
          <span class="text-muted-foreground" aria-hidden="true">→</span>
        </router-link>
      </div>
    </section>

    <section class="mt-8">
      <h2 class="text-lg font-bold">Account</h2>
      <div class="mt-4 grid gap-3">
        <template v-if="userStore.user">
          <router-link to="/profile" class="more-link">
            <div>
              <p class="font-bold">Profile</p>
              <p class="mt-1 text-sm text-muted-foreground">{{ userStore.user.email }}</p>
            </div>
            <span class="text-muted-foreground" aria-hidden="true">→</span>
          </router-link>
          <router-link to="/favorites" class="more-link">
            <div>
              <p class="font-bold">Saved homes</p>
              <p class="mt-1 text-sm text-muted-foreground">
                {{ favoritesStore.count }} saved
              </p>
            </div>
            <span class="text-muted-foreground" aria-hidden="true">→</span>
          </router-link>
          <router-link
            v-if="userStore.canAccessAdmin"
            to="/career"
            class="more-link"
          >
            <div>
              <p class="font-bold">Professional+</p>
              <p class="mt-1 text-sm text-muted-foreground">Career workspace preview</p>
            </div>
            <span class="text-muted-foreground" aria-hidden="true">→</span>
          </router-link>
        </template>
        <template v-else>
          <router-link to="/login" class="more-link">
            <div>
              <p class="font-bold">Log in</p>
              <p class="mt-1 text-sm text-muted-foreground">Access saved homes and messages</p>
            </div>
            <span class="text-muted-foreground" aria-hidden="true">→</span>
          </router-link>
          <router-link to="/signup" class="more-link">
            <div>
              <p class="font-bold">Sign up</p>
              <p class="mt-1 text-sm text-muted-foreground">Create a PrefabIQ account</p>
            </div>
            <span class="text-muted-foreground" aria-hidden="true">→</span>
          </router-link>
        </template>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router'
import ThemeToggle from '@/components/layout/ThemeToggle.vue'
import { primaryNavItems as nav } from '@/lib/primaryNav'
import { useFavoritesStore } from '@/stores/favorites'
import { useUserStore } from '@/stores/user'

const route = useRoute()
const userStore = useUserStore()
const favoritesStore = useFavoritesStore()

const details: Record<string, string> = {
  explore: 'Search manufactured and modular inventory',
  sell: 'List a home and reach serious buyers',
  pros: 'Find manufacturers, dealers and contractors',
  insights: 'Industry news and market context',
  assetiq: 'Your digital home passport',
  advertise: 'Spotlight placement for inventory and brands',
  pricing: 'Membership and listing plans',
}

const primaryNavItems = nav.map((item) => ({
  ...item,
  detail: details[item.id] ?? 'Open page',
}))

function isActive(to: string) {
  if (to === '/search') {
    return route.path === '/search' || route.path.startsWith('/listings/')
  }
  return route.path === to || route.path.startsWith(`${to}/`)
}
</script>
