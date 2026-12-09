<template>
  <div class="prefab-wrap">
    <div class="hero-fold rounded-xl px-8 py-9">
      <p class="prefab-eyebrow relative z-[1]">Verified professional · illustrative profile</p>
      <h1 class="relative z-[1] mt-2 text-3xl font-extrabold text-white">Jordan David</h1>
      <p class="relative z-[1] mt-2 text-[#c4d8d6]">Home Consultant · Moncks Corner, SC</p>
    </div>

    <div class="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <div v-for="stat in stats" :key="stat.label" class="feature-tile">
        <p class="text-sm text-muted-foreground">{{ stat.label }}</p>
        <p class="mt-1 text-3xl font-extrabold tracking-tight">{{ stat.value }}</p>
      </div>
    </div>

    <div class="mt-8 grid gap-5 lg:grid-cols-2">
      <div class="feature-tile">
        <h3 class="font-bold">About & experience</h3>
        <p class="mt-2 text-sm text-muted-foreground">Manufactured and modular housing · Land-home packages · Custom orders</p>
        <p class="mt-2 text-sm text-muted-foreground">Reviews, achievements and customer-approved gallery.</p>
        <div class="mt-4 flex flex-wrap gap-2">
          <Button @click="notice = 'Message professional'">Message</Button>
          <Button variant="outline" @click="notice = 'Appointment request'">Request appointment</Button>
        </div>
      </div>
      <div class="feature-tile">
        <h3 class="font-bold">Working hours</h3>
        <p class="mt-1 text-sm text-muted-foreground">Eastern Time · Sample schedule</p>
        <div class="mt-4 space-y-2 text-sm">
          <div v-for="row in hours" :key="row.day" class="flex justify-between gap-3">
            <span>{{ row.day }}</span>
            <strong>{{ row.hours }}</strong>
          </div>
        </div>
        <p class="mt-4 text-xs text-muted-foreground">
          Response time calculated during working hours; automated replies excluded.
        </p>
      </div>
    </div>

    <p v-if="notice" class="mt-4 rounded-lg bg-[#e8f3ef] p-3 text-sm text-[#315b50] dark:bg-primary/10 dark:text-foreground">
      Preview only — “{{ notice }}” does not transmit information yet.
    </p>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import Button from '@/components/ui/Button.vue'

const notice = ref('')
const stats = [
  { label: 'Customer rating', value: '4.9 / 5' },
  { label: 'Avg. response time', value: '24 min' },
  { label: 'Career closings', value: '108' },
  { label: 'Response rate', value: '98%' },
]
const hours = [
  { day: 'Monday', hours: '9 AM – 6 PM' },
  { day: 'Tuesday', hours: '9 AM – 6 PM' },
  { day: 'Wednesday', hours: '9 AM – 6 PM' },
  { day: 'Thursday', hours: 'Off' },
  { day: 'Friday', hours: '9 AM – 6 PM' },
  { day: 'Saturday', hours: '9 AM – 6 PM' },
  { day: 'Sunday', hours: 'Off' },
]
</script>
