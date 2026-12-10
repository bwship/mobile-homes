<template>
  <div class="space-y-4">
    <section v-for="block in blocks" :key="block.id" class="rounded-xl border border-border bg-card">
      <div class="flex items-center justify-between gap-2 border-b border-border px-4 py-3">
        <h2 class="text-sm font-semibold">{{ block.title }}</h2>
        <button
          v-if="canManage"
          type="button"
          class="text-xs font-semibold text-primary hover:underline"
          @click="emit('edit', block.id)"
        >
          Edit
        </button>
      </div>
      <div class="space-y-2 px-4 py-3 text-sm">
        <div v-for="row in block.rows" :key="row.label" class="flex justify-between gap-3">
          <span class="text-muted-foreground">{{ row.label }}</span>
          <span class="text-right font-medium">{{ row.value }}</span>
        </div>
        <div v-if="block.chips?.length" class="flex flex-wrap gap-1.5 pt-1">
          <span
            v-for="chip in block.chips"
            :key="chip"
            class="rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium"
          >
            {{ chip }}
          </span>
        </div>
        <p v-if="!block.rows.length && !block.chips?.length" class="text-muted-foreground">No details yet.</p>
      </div>
    </section>

    <section v-if="listing.documents?.length" class="rounded-xl border border-border bg-card px-4 py-3">
      <h2 class="mb-2 text-sm font-semibold">Documents</h2>
      <ul class="space-y-1 text-sm">
        <li v-for="doc in listing.documents" :key="doc._id">
          <a :href="doc.url" target="_blank" rel="noopener" class="text-primary hover:underline">{{ doc.fileName }}</a>
        </li>
      </ul>
    </section>

    <section v-if="listing.matterportUrl || listing.videoUrl" class="rounded-xl border border-border bg-card px-4 py-3">
      <h2 class="mb-2 text-sm font-semibold">Virtual tours</h2>
      <div class="flex flex-col gap-2 text-sm">
        <a v-if="listing.matterportUrl" :href="listing.matterportUrl" target="_blank" rel="noopener" class="text-primary hover:underline">
          Matterport / 3D tour
        </a>
        <a v-if="listing.videoUrl" :href="listing.videoUrl" target="_blank" rel="noopener" class="text-primary hover:underline">
          Video tour
        </a>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { assetTypeLabel, transactionLabel } from '@/lib/listingStudioOptions'
import type { StudioStepId } from '@/lib/listingStudioOptions'

const props = defineProps<{
  listing: any
  canManage?: boolean
}>()

const emit = defineEmits<{ edit: [StudioStepId] }>()

function row(label: string, value: unknown) {
  if (value == null || value === '') return null
  return { label, value: String(value) }
}

const blocks = computed(() => {
  const l = props.listing
  const d = l.details ?? {}
  return [
    {
      id: 'type' as StudioStepId,
      title: 'Listing type',
      rows: [
        row('Seller role', l.sellerRole),
        row('Transaction', transactionLabel(l.listingType)),
        row('Property type', assetTypeLabel(l.assetType)),
        row('Condition', l.condition),
        row('Included', l.propertyScope),
        row('Inventory', l.inventoryType),
      ].filter(Boolean) as { label: string; value: string }[],
      chips: l.priceIncludes,
    },
    {
      id: 'identity' as StudioStepId,
      title: 'Home identity',
      rows: [
        row('Manufacturer', l.manufacturer),
        row('Factory', d.factoryName),
        row('Model', l.model),
        row('Model #', l.modelNumber),
        row('Year', l.yearBuilt),
        row('Title status', l.titleStatus),
        row('Warranty', l.warrantyStatus),
        row('Serial (private)', props.canManage ? d.serialNumber : null),
        row('HUD label (private)', props.canManage ? d.hudLabel : null),
      ].filter(Boolean) as { label: string; value: string }[],
    },
    {
      id: 'layout' as StudioStepId,
      title: 'Dimensions & layout',
      rows: [
        row('Beds / baths', [l.beds, l.baths].filter((x) => x != null).join(' / ')),
        row('Sq ft', l.sqft),
        row('Size', l.widthFeet && l.lengthFeet ? `${l.widthFeet}×${l.lengthFeet} ft` : null),
        row('Sections', l.sections),
        row('Ceilings', l.ceilingHeight),
        row('Stories', l.stories),
      ].filter(Boolean) as { label: string; value: string }[],
      chips: d.layoutFeatures,
    },
    {
      id: 'pricing' as StudioStepId,
      title: 'Pricing & availability',
      rows: [
        row('Price scope', l.priceScope),
        row('Deposit', l.depositCents != null ? `$${(l.depositCents / 100).toLocaleString()}` : null),
        row('Available', l.readyDate),
        row('Negotiable', l.negotiable == null ? null : l.negotiable ? 'Yes' : 'No'),
      ].filter(Boolean) as { label: string; value: string }[],
      chips: [...(l.financingOptions ?? []), ...(l.enabledActions ?? [])],
    },
    {
      id: 'site' as StudioStepId,
      title: 'Land & site',
      rows: [
        row('Community', l.communityName),
        row('County', d.county),
        row('Acreage', d.acreage),
        row('Land status', d.landStatus),
        row('Water', d.waterSource),
        row('Sewer', d.sewerSeptic),
      ].filter(Boolean) as { label: string; value: string }[],
      chips: d.siteFeatures,
    },
  ]
})
</script>