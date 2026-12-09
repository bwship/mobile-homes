<template>
  <div class="prefab-wrap">
    <p class="prefab-eyebrow">Professional+ / Individual memberships</p>
    <h1 class="mt-2 text-4xl font-extrabold tracking-tight">Invest in your career.</h1>
    <p class="mt-3 max-w-3xl text-muted-foreground">
      One permanent professional identity. Free organic discovery across verified service territories. Companies can claim profiles free; enterprise pricing comes later.
    </p>

    <div class="mt-8 flex flex-wrap items-center gap-3">
      <select
        v-model="memberRole"
        class="h-11 rounded-lg border border-border bg-card px-3 text-sm font-semibold"
      >
        <option v-for="role in roles" :key="role" :value="role">{{ role }}</option>
      </select>
      <div class="inline-flex gap-2">
        <Button :variant="annual ? 'outline' : 'default'" @click="annual = false">Monthly</Button>
        <Button :variant="annual ? 'default' : 'outline'" @click="annual = true">Annual</Button>
      </div>
    </div>

    <div class="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
      <div
        v-for="(plan, index) in plans"
        :key="plan[0]"
        class="feature-tile flex flex-col gap-3"
        :class="index === selectedIndex && 'ring-2 ring-[hsl(var(--brand-iq))]'"
      >
        <h3 class="text-lg font-bold">{{ plan[0] }}</h3>
        <p class="text-3xl font-extrabold tracking-tight">
          {{ money(displayPrice(plan[1])) }}
          <span class="text-sm font-semibold text-muted-foreground">/{{ annual ? 'yr' : 'mo' }}</span>
        </p>
        <p class="text-sm text-muted-foreground">{{ plan[2] }}</p>
        <ul class="space-y-1 text-sm text-muted-foreground">
          <li>✓ Public profile & organic discovery</li>
          <li v-if="index">✓ Private career tools & AI insights</li>
          <li v-if="plan[3]">✓ Included advertising: {{ plan[3].toLocaleString() }} monthly impressions</li>
          <li v-if="plan[4]">✓ {{ plan[4] }} active campaigns</li>
        </ul>
        <Button class="mt-auto" variant="outline" @click="previewPlan(index)">
          Preview plan
        </Button>
      </div>
    </div>

    <div class="mt-8 rounded-lg bg-[#e8f3ef] p-4 text-sm text-[#315b50] dark:bg-primary/10 dark:text-foreground">
      Advertising tiers activate after traffic and compliance validation. No guaranteed impressions, automatic overages or standalone individual ads. Annual rates proposed; paid placement never changes organic ranking.
    </div>

    <div class="mt-10 grid gap-5 md:grid-cols-3">
      <div class="feature-tile">
        <h3 class="font-bold">AssetIQ+</h3>
        <p class="mt-1 text-2xl font-extrabold">{{ annual ? '$24.99/year' : '$2.99/month' }}</p>
        <p class="mt-2 text-sm text-muted-foreground">Private home passport, reminders and ownership tools.</p>
      </div>
      <div class="feature-tile">
        <h3 class="font-bold">Sell a home</h3>
        <p class="mt-2 text-sm text-muted-foreground">First 5 active listings free. Extra listing $4.99/month or 5 for $19.99/month.</p>
      </div>
      <div class="feature-tile">
        <h3 class="font-bold">Organizations</h3>
        <p class="mt-2 text-sm text-muted-foreground">Free claim and verification. Corporate subscriptions deferred until adoption justifies them.</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import Button from '@/components/ui/Button.vue'
import { individualPlans, money } from '@/lib/prefabSample'

const router = useRouter()
const roles = Object.keys(individualPlans)
const memberRole = ref(roles[0])
const annual = ref(false)
const selectedIndex = ref(1)

const plans = computed(() => individualPlans[memberRole.value] ?? [])

function displayPrice(monthly: number) {
  if (!monthly) return 0
  return annual.value ? Math.round(monthly) * 10 - 0.01 : monthly
}

function previewPlan(index: number) {
  selectedIndex.value = index
  router.push('/spotlight')
}
</script>
