<template>
  <div class="auth-card">
    <div class="auth-card-hero">
      <div class="auth-card-hero-glow" aria-hidden="true" />
      <div class="auth-card-hero-ring" aria-hidden="true" />
      <p class="relative z-[1] text-[11px] font-extrabold uppercase tracking-[0.18em] text-[hsl(var(--brand-iq))]">
        Factory-Built. Data-Driven.
      </p>
    </div>

    <div class="relative z-10 -mt-7 px-6">
      <slot name="icon">
        <BrandLogo to="/" size="sm" badge class="auth-card-badge" />
      </slot>
    </div>

    <div class="space-y-5 px-6 pb-6 pt-5">
      <div v-if="title || subtitle || $slots.heading" class="space-y-1.5">
        <slot name="heading">
          <h1 v-if="title" class="text-2xl font-extrabold tracking-tight">{{ title }}</h1>
          <p v-if="subtitle" class="text-sm leading-relaxed text-muted-foreground">{{ subtitle }}</p>
        </slot>
      </div>
      <slot />
    </div>

    <div class="border-t border-border/70 bg-muted/30 px-6 py-3 dark:bg-muted/20">
      <div class="flex items-center justify-center">
        <AuthThemeToggle />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import BrandLogo from '@/components/BrandLogo.vue'
import AuthThemeToggle from '@/components/layout/AuthThemeToggle.vue'

defineProps<{
  title?: string
  subtitle?: string
}>()
</script>
