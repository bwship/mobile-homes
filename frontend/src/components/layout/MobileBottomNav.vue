<template>
  <nav
    v-if="!hideOnStudio"
    class="mobile-bottom-nav relative z-40 shrink-0 border-t border-border bg-card lg:hidden"
    aria-label="Primary"
  >
    <div class="flex h-[52px] items-stretch px-1">
      <router-link
        to="/search"
        class="mobile-bottom-nav-item"
        :class="isExplore && 'mobile-bottom-nav-item-active'"
        aria-label="Explore"
      >
        <svg class="h-[23px] w-[23px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.7">
          <circle cx="10" cy="10" r="6" />
          <path stroke-linecap="round" d="m15 15 6 6" />
        </svg>
        <span>Explore</span>
      </router-link>

      <router-link
        to="/favorites"
        class="mobile-bottom-nav-item"
        :class="isFavorites && 'mobile-bottom-nav-item-active'"
        aria-label="Saved homes"
      >
        <span class="relative">
          <svg class="h-[23px] w-[23px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.7">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M12 21 3 12c-6-8 4-12 9-5 5-7 15-3 9 5l-9 9z"
            />
          </svg>
          <span
            v-if="favoritesStore.count > 0"
            class="absolute -right-2 -top-1.5 inline-flex h-4 min-w-[1rem] items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-white"
          >
            {{ favoritesStore.count > 99 ? '99+' : favoritesStore.count }}
          </span>
        </span>
        <span>Saved</span>
      </router-link>

      <router-link
        to="/pros"
        class="mobile-bottom-nav-item"
        :class="isPros && 'mobile-bottom-nav-item-active'"
        aria-label="Find a Pro"
      >
        <svg class="h-[23px] w-[23px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.7">
          <circle cx="9" cy="7" r="3" />
          <path stroke-linecap="round" d="M2 21v-3a7 7 0 0 1 14 0v3M17 4a3 3 0 0 1 0 6m2 3 3 8" />
        </svg>
        <span>Find a Pro</span>
      </router-link>

      <router-link
        to="/assetiq"
        class="mobile-bottom-nav-item"
        :class="isAssetIq && 'mobile-bottom-nav-item-active'"
        aria-label="AssetIQ"
      >
        <svg class="h-[23px] w-[23px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.7">
          <path stroke-linecap="round" stroke-linejoin="round" d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1V10.5z" />
        </svg>
        <span>AssetIQ</span>
      </router-link>

      <router-link
        to="/account"
        class="mobile-bottom-nav-item"
        :class="isAccount && 'mobile-bottom-nav-item-active'"
        aria-label="Account"
      >
        <svg class="h-[23px] w-[23px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.7">
          <circle cx="12" cy="7" r="4" />
          <path stroke-linecap="round" d="M4 21a8 8 0 0 1 16 0" />
        </svg>
        <span>Account</span>
      </router-link>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useFavoritesStore } from '@/stores/favorites'

const route = useRoute()
const favoritesStore = useFavoritesStore()

const isExplore = computed(
  () =>
    route.path === '/' ||
    route.path === '/search' ||
    (route.path.startsWith('/listings/') && !route.path.endsWith('/studio')),
)
const isFavorites = computed(() => route.path.startsWith('/favorites'))
const isPros = computed(() => route.path.startsWith('/pros'))
const isAssetIq = computed(() => route.path.startsWith('/assetiq') || route.path.startsWith('/my-home'))
const isAccount = computed(() => route.path.startsWith('/account'))
const hideOnStudio = computed(
  () => route.path === '/listings/new' || /\/listings\/[^/]+\/studio$/.test(route.path),
)
</script>