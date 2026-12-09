<template>
  <SidebarProvider>
    <div class="flex h-dvh flex-col overflow-hidden bg-background">
      <AppTopBar />

      <MobileSidebarDrawer />

      <div class="min-h-0 flex-1 overflow-y-auto scrollbar-thin">
        <main class="flex-1">
          <RouterView />
        </main>
        <footer class="mt-auto bg-[hsl(var(--brand-ink))] px-[5%] py-9 text-[#c4d8d6]">
          <div class="mx-auto flex max-w-[1440px] flex-col gap-3">
            <BrandLogo inverted size="md" />
            <p class="text-sm font-semibold text-white">Factory-Built. Data-Driven.</p>
            <p class="text-sm text-[#a5acaf]">
              The Manufactured & Modular Housing Platform
            </p>
            <div class="mt-2 flex flex-wrap gap-4 text-sm">
              <router-link
                v-if="userStore.canAccessAdmin"
                to="/admin/listings"
                class="hover:text-white"
              >
                Admin
              </router-link>
              <router-link to="/roadmap" class="hover:text-white">Developer roadmap</router-link>
              <router-link to="/career" class="hover:text-white">Professional access</router-link>
            </div>
          </div>
        </footer>
      </div>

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
import { RouterView } from 'vue-router'
import AppTopBar from '@/components/layout/AppTopBar.vue'
import BrandLogo from '@/components/BrandLogo.vue'
import MobileSidebarDrawer from '@/components/layout/MobileSidebarDrawer.vue'
import InboxDrawer from '@/components/layout/InboxDrawer.vue'
import ImpersonateCommandDialog from '@/components/admin/ImpersonateCommandDialog.vue'
import AuthModal from '@/components/auth/AuthModal.vue'
import { SidebarProvider } from '@/components/ui/sidebar'
import { useUserStore } from '@/stores/user'
import { useAuthModalStore } from '@/stores/authModal'
import { useFavoritesStore } from '@/stores/favorites'

const userStore = useUserStore()
const authModal = useAuthModalStore()
const favoritesStore = useFavoritesStore()

function onAuthSuccess() {
  authModal.handleSuccess()
  void favoritesStore.refresh()
}
</script>
