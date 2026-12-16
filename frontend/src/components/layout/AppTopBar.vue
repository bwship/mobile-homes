<template>
  <header
    class="relative z-[60] shrink-0 border-b border-border bg-card"
    :class="isListingStudio && 'max-lg:hidden'"
  >
    <!-- Mobile: logo + inbox icons only -->
    <div
      v-if="!isListingStudio"
      class="flex min-h-[56px] items-center justify-between gap-3 px-4 py-2 lg:hidden"
    >
      <BrandLogo to="/search" size="sm" class="min-w-0 shrink-0" />
      <div v-if="userStore.user" class="flex items-center gap-1">
        <button
          v-if="inboxStore.isOpen"
          type="button"
          class="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border px-3 text-sm font-semibold text-foreground"
          aria-label="Close inbox"
          @click="closeMobileInbox"
        >
          <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
          Close
        </button>
        <template v-else>
          <button
            type="button"
            class="relative inline-flex h-10 w-10 items-center justify-center rounded-md text-muted-foreground"
            :class="inboxStore.isOpen && inboxStore.activeTab === 'notifications' && 'bg-muted text-foreground'"
            aria-label="Notifications"
            @click="inboxStore.toggle('notifications')"
          >
            <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.7">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0"
              />
            </svg>
            <span
              v-if="notificationsStore.unreadCount > 0"
              class="absolute right-1 top-1 h-2 w-2 rounded-full bg-primary"
            />
          </button>
          <button
            type="button"
            class="relative inline-flex h-10 w-10 items-center justify-center rounded-md text-muted-foreground"
            :class="inboxStore.isOpen && inboxStore.activeTab === 'messages' && 'bg-muted text-foreground'"
            aria-label="Messages"
            @click="inboxStore.toggle('messages')"
          >
            <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.7">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
              />
            </svg>
            <span
              v-if="messagesStore.unreadCount > 0"
              class="absolute right-1 top-1 h-2 w-2 rounded-full bg-primary"
            />
          </button>
        </template>
      </div>
    </div>

    <div class="hidden min-h-[76px] items-center justify-between gap-3 px-[5%] py-3 lg:flex">
      <div class="flex min-w-0 flex-1 items-center gap-6">
        <BrandLogo to="/" size="md" class="min-w-0 shrink-0" />
        <PrimaryNav />
      </div>

      <div class="flex shrink-0 items-center gap-2">
        <Tooltip text="Search" position="bottom">
          <router-link
            to="/search"
            class="hidden h-9 w-9 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground lg:inline-flex"
            :class="isSearchActive && 'bg-muted text-foreground'"
            aria-label="Search"
          >
            <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-4.35-4.35M11 18a7 7 0 100-14 7 7 0 000 14z" />
            </svg>
          </router-link>
        </Tooltip>

        <template v-if="userStore.user">
          <div class="flex items-center gap-0.5 sm:gap-1">
            <Tooltip text="Favorites" position="bottom">
              <router-link
                to="/favorites"
                class="relative hidden h-9 w-9 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground lg:inline-flex"
                :class="route.path.startsWith('/favorites') && 'bg-muted text-foreground'"
                aria-label="Favorites"
              >
                <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M4.318 6.318a4.5 4.5 0 016.364 0L12 7.636l1.318-1.318a4.5 4.5 0 116.364 6.364L12 20.364l-7.682-7.682a4.5 4.5 0 010-6.364z"
                  />
                </svg>
                <span
                  v-if="favoritesStore.count > 0"
                  class="absolute -right-0.5 -top-0.5 inline-flex h-4 min-w-[1rem] items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-white"
                >
                  {{ favoritesStore.count > 99 ? '99+' : favoritesStore.count }}
                </span>
              </router-link>
            </Tooltip>

            <Tooltip text="Notifications" position="bottom">
              <button
                type="button"
                class="relative inline-flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                :class="inboxStore.isOpen && inboxStore.activeTab === 'notifications' && 'bg-muted text-foreground'"
                aria-label="Notifications"
                @click="inboxStore.toggle('notifications')"
              >
                <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0"
                  />
                </svg>
                <span
                  v-if="notificationsStore.unreadCount > 0"
                  class="absolute -right-0.5 -top-0.5 inline-flex h-4 min-w-[1rem] items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-white"
                >
                  {{ notificationsStore.unreadCount > 99 ? '99+' : notificationsStore.unreadCount }}
                </span>
              </button>
            </Tooltip>

            <Tooltip text="Messages" position="bottom">
              <button
                type="button"
                class="relative inline-flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                :class="inboxStore.isOpen && inboxStore.activeTab === 'messages' && 'bg-muted text-foreground'"
                aria-label="Messages"
                @click="inboxStore.toggle('messages')"
              >
                <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                  />
                </svg>
                <span
                  v-if="messagesStore.unreadCount > 0"
                  class="absolute -right-0.5 -top-0.5 inline-flex h-4 min-w-[1rem] items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-white"
                >
                  {{ messagesStore.unreadCount > 99 ? '99+' : messagesStore.unreadCount }}
                </span>
              </button>
            </Tooltip>
          </div>

          <TopBarUserMenu />
        </template>
        <template v-else>
          <div class="ml-1 flex items-center gap-2 sm:gap-3">
            <router-link
              to="/login"
              class="text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground"
            >
              Log in
            </router-link>
            <router-link
              to="/signup"
              class="inline-flex h-9 items-center justify-center rounded-lg bg-primary px-3 text-sm font-semibold text-primary-foreground transition-colors hover:brightness-110 sm:h-10 sm:px-4"
            >
              Sign up
            </router-link>
          </div>
        </template>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import BrandLogo from '@/components/BrandLogo.vue'
import PrimaryNav from '@/components/layout/PrimaryNav.vue'
import TopBarUserMenu from '@/components/layout/TopBarUserMenu.vue'
import Tooltip from '@/components/ui/Tooltip.vue'
import { useFavoritesStore } from '@/stores/favorites'
import { useInboxStore } from '@/stores/inbox'
import { useMessagesStore } from '@/stores/messages'
import { useNotificationsStore } from '@/stores/notifications'
import { useUserStore } from '@/stores/user'
import { useListingStudioRoute } from '@/composables/useListingStudioRoute'

const route = useRoute()
const isListingStudio = useListingStudioRoute()
const favoritesStore = useFavoritesStore()
const inboxStore = useInboxStore()
const messagesStore = useMessagesStore()
const notificationsStore = useNotificationsStore()
const userStore = useUserStore()

const isSearchActive = computed(
  () => route.path === '/search' || route.path.startsWith('/listings/'),
)

function closeMobileInbox() {
  messagesStore.backToList()
  inboxStore.close()
}
</script>

