<template>
  <nav
    v-if="!hideOnStudio"
    class="mobile-bottom-nav relative z-40 shrink-0 border-t border-border bg-card lg:hidden"
    aria-label="Primary"
  >
    <div class="mobile-bottom-nav-row">
      <router-link
        to="/"
        class="mobile-bottom-nav-item"
        :class="isHome && 'mobile-bottom-nav-item-active'"
        aria-label="Home"
      >
        <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M3 10.5L12 3l9 7.5V20a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1v-9.5z"
          />
        </svg>
        <span>Home</span>
      </router-link>

      <router-link
        to="/favorites"
        class="mobile-bottom-nav-item"
        :class="isFavorites && 'mobile-bottom-nav-item-active'"
        aria-label="Favorites"
      >
        <span class="relative">
          <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M4.318 6.318a4.5 4.5 0 016.364 0L12 7.636l1.318-1.318a4.5 4.5 0 116.364 6.364L12 20.364l-7.682-7.682a4.5 4.5 0 010-6.364z"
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

      <div class="mobile-bottom-nav-slot" aria-hidden="true" />

      <router-link
        to="/assetiq"
        class="mobile-bottom-nav-item"
        :class="isAssetIq && 'mobile-bottom-nav-item-active'"
        aria-label="AssetIQ"
      >
        <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M3 7.5A1.5 1.5 0 014.5 6h15A1.5 1.5 0 0121 7.5v9a1.5 1.5 0 01-1.5 1.5h-15A1.5 1.5 0 013 16.5v-9z"
          />
          <path stroke-linecap="round" stroke-linejoin="round" d="M3 10h18M8 6v4m8-4v4" />
        </svg>
        <span>AssetIQ</span>
      </router-link>

      <router-link
        to="/more"
        class="mobile-bottom-nav-item"
        :class="isMore && 'mobile-bottom-nav-item-active'"
        aria-label="More"
      >
        <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M5 12h.01M12 12h.01M19 12h.01M6 12a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0z"
          />
        </svg>
        <span>More</span>
      </router-link>
    </div>

    <router-link
      to="/search"
      class="mobile-bottom-nav-search"
      :class="isSearch && 'mobile-bottom-nav-search-active'"
      aria-label="Search homes"
    >
      <svg class="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.25">
        <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-4.35-4.35M11 18a7 7 0 100-14 7 7 0 000 14z" />
      </svg>
    </router-link>
  </nav>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useFavoritesStore } from '@/stores/favorites'

const route = useRoute()
const favoritesStore = useFavoritesStore()

const isHome = computed(() => route.path === '/')
const isFavorites = computed(() => route.path.startsWith('/favorites'))
const isSearch = computed(() => route.path === '/search' || route.path.startsWith('/listings/'))
const isAssetIq = computed(() => route.path.startsWith('/assetiq') || route.path.startsWith('/my-home'))
const isMore = computed(() => route.path.startsWith('/more'))
const hideOnStudio = computed(
  () => route.path === '/listings/new' || /\/listings\/[^/]+\/studio$/.test(route.path),
)
</script>
