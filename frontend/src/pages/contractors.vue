<template>
  <div class="prefab-wrap">
    <p class="prefab-eyebrow">Contractor workspace</p>
    <h1 class="mt-2 text-3xl font-bold tracking-tight">Digital estimate builder</h1>

    <div class="feature-tile mt-8">
      <p class="text-sm text-muted-foreground">Sample estimate · Site preparation</p>
      <div class="mt-4 grid gap-3 sm:grid-cols-2">
        <input v-model="customer" class="h-11 rounded-lg border border-border bg-card px-3 text-sm" placeholder="Customer name" />
        <input v-model="address" class="h-11 rounded-lg border border-border bg-card px-3 text-sm" placeholder="Project address" />
      </div>

      <div class="mt-6 overflow-x-auto">
        <table class="w-full min-w-[560px] border-collapse text-left text-sm">
          <thead class="bg-muted/60 text-xs uppercase text-muted-foreground">
            <tr>
              <th class="px-3 py-3">Service</th>
              <th class="px-3 py-3">Quantity</th>
              <th class="px-3 py-3">Unit price</th>
              <th class="px-3 py-3">Total</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(row, index) in rows" :key="index" class="border-t border-border">
              <td class="px-3 py-2">
                <input v-model="row.service" class="h-9 w-full rounded border border-border bg-card px-2" />
              </td>
              <td class="px-3 py-2">
                <input v-model.number="row.qty" type="number" min="0" class="h-9 w-24 rounded border border-border bg-card px-2" />
              </td>
              <td class="px-3 py-2">
                <input v-model.number="row.price" type="number" min="0" class="h-9 w-28 rounded border border-border bg-card px-2" />
              </td>
              <td class="px-3 py-2 font-semibold">{{ money(row.qty * row.price) }}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <Button class="mt-4" variant="outline" @click="rows.push({ service: 'New service', qty: 1, price: 0 })">
        Add line
      </Button>

      <h2 class="mt-6 text-3xl font-extrabold tracking-tight">{{ money(total) }}</h2>
      <p class="text-sm text-muted-foreground">Before applicable taxes · Draft only</p>
      <div class="mt-4 flex flex-wrap gap-2">
        <Button @click="notice = 'Send estimate'">Preview quote delivery</Button>
        <Button variant="outline" @click="printEstimate">Print estimate</Button>
      </div>
      <p v-if="notice" class="mt-4 rounded-lg bg-[#e8f3ef] p-3 text-sm text-[#315b50] dark:bg-primary/10 dark:text-foreground">
        Preview only — “{{ notice }}” does not transmit information yet.
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import Button from '@/components/ui/Button.vue'
import { money } from '@/lib/prefabSample'

const customer = ref('')
const address = ref('')
const notice = ref('')
const rows = reactive([
  { service: 'Site clearing', qty: 1, price: 2500 },
  { service: 'Dirt pad', qty: 1, price: 3200 },
  { service: 'Driveway', qty: 80, price: 35 },
])

const total = computed(() => rows.reduce((sum, row) => sum + row.qty * row.price, 0))

function printEstimate() {
  window.print()
}
</script>
