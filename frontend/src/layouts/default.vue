<template>
  <SidebarProvider>
    <div class="flex h-dvh flex-col overflow-hidden bg-background">
      <AppTopBar />

      <div ref="pageScroll" class="min-h-0 flex-1 overflow-y-auto scrollbar-thin">
        <div class="flex min-h-full flex-col">
          <main class="flex flex-1 flex-col">
            <RouterView />
          </main>
          <footer class="hidden border-t border-white/10 bg-[#101820] px-[5%] py-10 text-[#c4d8d6] lg:block">
            <div class="mx-auto flex max-w-[1440px] flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div class="space-y-3">
                <BrandLogo inverted size="md" />
                <p class="text-sm font-semibold text-white">Factory-Built. Data-Driven.</p>
                <p class="max-w-md text-sm text-[#a5acaf]">
                  The Manufactured & Modular Housing Platform
                </p>
              </div>
              <div class="flex flex-wrap gap-x-5 gap-y-2 text-sm">
                <router-link to="/search" class="hover:text-white">Explore</router-link>
                <router-link to="/sell" class="hover:text-white">Sell</router-link>
                <router-link to="/pros" class="hover:text-white">Find a Pro</router-link>
                <router-link to="/news" class="hover:text-white">Insights</router-link>
                <router-link to="/pricing" class="hover:text-white">Pricing</router-link>
              </div>
            </div>
            <div class="mx-auto mt-8 flex max-w-[1440px] flex-col gap-2 border-t border-white/10 pt-6 text-xs text-[#a5acaf] sm:flex-row sm:items-center sm:justify-between">
              <p>© {{ year }} PrefabIQ. All rights reserved.</p>
              <p>prefabiq.io</p>
            </div>
          </footer>
        </div>
      </div>

      <MobileBottomNav />
      <InboxDrawer v-if="userStore.user" />
    </div>
    <ImpersonateCommandDialog />
    <AuthModal
      :open="authModal.open"
      :initial-mode="authModal.mode"
      :reason="authModal.reason"
      :title="authModal.title"
      @close="authModal.hide()"
      @success="onAuthSuccess"
    />
  </SidebarProvider>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { RouterView, useRoute } from 'vue-router'
import AppTopBar from '@/components/layout/AppTopBar.vue'
import BrandLogo from '@/components/BrandLogo.vue'
import MobileBottomNav from '@/components/layout/MobileBottomNav.vue'
import InboxDrawer from '@/components/layout/InboxDrawer.vue'
import ImpersonateCommandDialog from '@/components/admin/ImpersonateCommandDialog.vue'
import AuthModal from '@/components/auth/AuthModal.vue'
import { SidebarProvider } from '@/components/ui/sidebar'
import { useUserStore } from '@/stores/user'
import { useAuthModalStore } from '@/stores/authModal'
import { useFavoritesStore } from '@/stores/favorites'

const year = new Date().getFullYear()
const route = useRoute()
const pageScroll = ref<HTMLElement | null>(null)
const userStore = useUserStore()
const authModal = useAuthModalStore()
const favoritesStore = useFavoritesStore()

watch(
  () => route.fullPath,
  () => {
    pageScroll.value?.scrollTo({ top: 0, left: 0 })
  },
)

function onAuthSuccess() {
  authModal.handleSuccess()
  void favoritesStore.refresh()
}
</script>
