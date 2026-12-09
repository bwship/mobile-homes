<template>
  <div class="flex min-h-[700px] flex-col bg-background lg:flex-row">
    <aside class="bg-[#101820] px-4 py-7 text-white lg:w-[220px] lg:shrink-0">
      <p class="prefab-eyebrow text-[hsl(var(--brand-iq))]">Professional+</p>
      <h2 class="mt-2 text-lg font-bold">My career</h2>
      <nav class="mt-4 flex flex-wrap gap-1 lg:flex-col">
        <button
          v-for="t in tabs"
          :key="t"
          type="button"
          class="rounded-lg px-3 py-2.5 text-left text-sm font-semibold transition-colors"
          :class="tab === t ? 'bg-primary text-white' : 'text-[#b9ceca] hover:bg-white/5'"
          @click="tab = t"
        >
          {{ t }}
        </button>
      </nav>
      <div class="mt-6 flex flex-col gap-2">
        <router-link to="/career/public" class="rounded-lg bg-primary px-3 py-2.5 text-center text-sm font-semibold text-white">
          Public profile
        </router-link>
        <router-link
          v-if="dealerLink"
          :to="dealerLink"
          class="rounded-lg border border-white/20 px-3 py-2.5 text-center text-sm font-semibold text-white hover:bg-white/5"
        >
          Business workspace
        </router-link>
        <router-link to="/contractors" class="rounded-lg border border-white/20 px-3 py-2.5 text-center text-sm font-semibold text-white hover:bg-white/5">
          Contractor quotes
        </router-link>
      </div>
    </aside>

    <section class="min-w-0 flex-1 p-6 md:p-8">
      <div class="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p class="prefab-eyebrow">Private career workspace · sample data</p>
          <h1 class="mt-2 text-3xl font-bold tracking-tight">{{ tab }}</h1>
        </div>
        <select v-model="role" class="h-10 rounded-lg border border-border bg-card px-3 text-sm font-semibold">
          <option v-for="r in roles" :key="r" :value="r">{{ r }}</option>
        </select>
      </div>

      <div v-if="tab === 'Overview'" class="mt-6 space-y-6">
        <div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <div v-for="stat in overviewStats" :key="stat.label" class="feature-tile">
            <p class="text-sm text-muted-foreground">{{ stat.label }}</p>
            <p class="mt-1 text-3xl font-extrabold tracking-tight">{{ stat.value }}</p>
          </div>
        </div>
        <div class="feature-tile">
          <h3 class="font-bold">Career performance</h3>
          <p class="mt-2 text-sm text-muted-foreground">
            Verified and self-reported statistics must be distinguished. GP and commissions are private.
          </p>
          <router-link to="/pricing" class="mt-4 inline-block">
            <Button>Manage membership</Button>
          </router-link>
        </div>
      </div>

      <div v-else-if="tab === 'Deal tracker'" class="mt-6 space-y-6">
        <div class="grid gap-4 sm:grid-cols-2">
          <div class="feature-tile">
            <p class="text-sm text-muted-foreground">Open pipeline</p>
            <p class="mt-1 text-3xl font-extrabold">$1.48M</p>
          </div>
          <div class="feature-tile">
            <p class="text-sm text-muted-foreground">Weighted forecast</p>
            <p class="mt-1 text-3xl font-extrabold">$932K</p>
          </div>
        </div>
        <div class="overflow-x-auto rounded-xl border border-border bg-card">
          <table class="w-full text-left text-sm">
            <thead class="bg-muted/60 text-xs uppercase text-muted-foreground">
              <tr>
                <th class="px-4 py-3">Deal</th>
                <th class="px-4 py-3">Stage</th>
                <th class="px-4 py-3">Estimated close</th>
                <th class="px-4 py-3">Probability</th>
              </tr>
            </thead>
            <tbody>
              <tr class="border-t border-border">
                <td class="px-4 py-3">Sample A</td>
                <td class="px-4 py-3">Under contract</td>
                <td class="px-4 py-3">Jan 11</td>
                <td class="px-4 py-3">80%</td>
              </tr>
              <tr class="border-t border-border">
                <td class="px-4 py-3">Sample B</td>
                <td class="px-4 py-3">Prequalified</td>
                <td class="px-4 py-3">Feb 5</td>
                <td class="px-4 py-3">50%</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p class="text-sm text-muted-foreground">Illustrative forecasts, not guarantees.</p>
      </div>

      <div v-else-if="tab === 'Contacts'" class="feature-tile mt-6">
        <h3 class="font-bold">Authorized personal network</h3>
        <p class="mt-2 text-sm text-muted-foreground">Lenders · Insurance agents · Realtors · Contractors</p>
        <Button class="mt-4" variant="outline" @click="notice = 'Add personal contact'">Add contact</Button>
      </div>

      <div v-else-if="tab === 'Gallery'" class="mt-6 grid gap-5 sm:grid-cols-3">
        <div v-for="item in gallery" :key="item" class="feature-tile p-0 overflow-hidden">
          <div class="flex h-36 items-center justify-center bg-muted text-xs text-muted-foreground">Customer-approved photo</div>
          <div class="p-4">
            <h3 class="font-bold">{{ item }}</h3>
          </div>
        </div>
      </div>

      <div v-else-if="tab === 'Availability'" class="feature-tile mt-6 space-y-3">
        <h3 class="font-bold">Weekly working hours · Eastern Time</h3>
        <div v-for="(day, i) in days" :key="day" class="flex flex-wrap items-center gap-3 text-sm">
          <span class="w-24 font-semibold">{{ day }}</span>
          <label class="inline-flex items-center gap-2">
            <input v-model="dayOn[i]" type="checkbox" />
            Working
          </label>
          <template v-if="dayOn[i]">
            <input type="time" value="09:00" class="rounded border border-border px-2 py-1" />
            <span>–</span>
            <input type="time" value="18:00" class="rounded border border-border px-2 py-1" />
          </template>
        </div>
        <label class="inline-flex items-center gap-2 text-sm"><input type="checkbox" checked /> Show public hours</label>
      </div>

      <div v-else-if="tab === 'Privacy'" class="feature-tile mt-6 space-y-2">
        <h3 class="font-bold">Public visibility</h3>
        <label v-for="item in privacyItems" :key="item" class="flex items-center gap-2 text-sm">
          <input type="checkbox" checked /> {{ item }}
        </label>
        <p class="pt-2 text-sm text-muted-foreground">GP, commissions, contacts, pipeline and AI insights remain private.</p>
      </div>

      <div v-else-if="tab === 'Spotlight'" class="mt-6">
        <p class="text-muted-foreground">Advertising preview for eligible memberships.</p>
        <router-link to="/spotlight" class="mt-4 inline-block">
          <Button>Open Spotlight</Button>
        </router-link>
      </div>

      <div v-else class="feature-tile mt-6">
        <h3 class="font-bold">AI weekly briefing</h3>
        <p class="mt-2 text-sm text-muted-foreground">
          Sample: review upcoming closings, stale follow-ups and progress toward your goals. Insights use authorized records only.
        </p>
      </div>

      <p v-if="notice" class="mt-4 rounded-lg bg-[#e8f3ef] p-3 text-sm text-[#315b50] dark:bg-primary/10 dark:text-foreground">
        Preview only — “{{ notice }}” does not transmit information yet.
      </p>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { useUserStore } from '@/stores/user'
import Button from '@/components/ui/Button.vue'

const userStore = useUserStore()
const tabs = ['Overview', 'Deal tracker', 'Contacts', 'Gallery', 'AI insights', 'Availability', 'Privacy', 'Spotlight'] as const
const tab = ref<(typeof tabs)[number]>('Overview')
const roles = ['Home consultant', 'Loan officer', 'Insurance agent', 'Realtor', 'Contractor', 'Factory representative', 'Community manager']
const role = ref(roles[0])
const notice = ref('')
const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
const dayOn = reactive([true, true, true, false, true, true, false])
const gallery = ['Closing day', 'Home delivery', 'Completed project']
const privacyItems = ['Authorized career closings', 'Authorized sales volume', 'Customer-approved gallery', 'Working hours']

const dealerLink = computed(() => {
  const orgId = userStore.user?.organizationId
  if (orgId && (userStore.isDealer || userStore.isAdmin || userStore.canAccessAdmin)) {
    return `/dealers/${orgId}`
  }
  return null
})

const overviewStats = computed(() => {
  if (role.value === 'Loan officer') {
    return [
      { label: 'Funded volume', value: '$14.8M' },
      { label: 'Loans funded', value: '108' },
      { label: 'Authorized gross profit', value: '$2.14M' },
      { label: 'Estimated commissions', value: '$82K' },
    ]
  }
  if (role.value === 'Insurance agent') {
    return [
      { label: 'Premium volume', value: '$180K' },
      { label: 'Policies written', value: '108' },
      { label: 'Authorized gross profit', value: '$2.14M' },
      { label: 'Estimated commissions', value: '$82K' },
    ]
  }
  return [
    { label: 'Career sales / contract volume', value: '$14.82M' },
    { label: 'Career closings / projects', value: '108' },
    { label: 'Authorized gross profit', value: '$2.14M' },
    { label: 'Estimated commissions', value: '$82K' },
  ]
})
</script>
