<template>
  <div class="space-y-6">
    <div v-show="stepId === 'type'" class="space-y-5">
      <StudioTileGrid v-model="form.sellerRole" title="Who is listing this property?" :tiles="sellerTiles" />
      <StudioChoiceChips title="Transaction type" :options="transactionLabels" :model-value="transactionChip" @update:model-value="onTransactionChip" />
      <StudioTileGrid v-model="form.assetType" title="Property type" :tiles="propertyTiles" />
      <StudioChoiceChips v-model="form.condition" title="Condition" :options="CONDITION_OPTIONS" />
      <StudioChoiceChips v-model="form.propertyScope" title="What is included?" :options="PROPERTY_SCOPE_OPTIONS" />
      <StudioChoiceChips v-model="form.inventoryType" title="Inventory type" :options="INVENTORY_TYPE_OPTIONS" />
    </div>

    <div v-show="stepId === 'identity'" class="studio-fields">
      <label class="studio-field wide">
        <span>Listing title *</span>
        <Input v-model="form.title" :error="titleError" placeholder="e.g. The River — 4 Bedroom Farmhouse" />
        <p v-if="titleError" class="mt-1.5 text-sm font-medium text-destructive">Listing title is required.</p>
      </label>
      <label class="studio-field"><span>Manufacturer</span><Input v-model="form.manufacturer" /></label>
      <label class="studio-field"><span>Manufacturing facility</span><Input v-model="form.factoryName" /></label>
      <label class="studio-field"><span>Model name</span><Input v-model="form.model" /></label>
      <label class="studio-field"><span>Model / floor plan number</span><Input v-model="form.modelNumber" /></label>
      <label class="studio-field"><span>Year built</span><Input v-model="form.yearBuilt" type="number" /></label>
      <label class="studio-field"><span>Serial number (private)</span><Input v-model="form.serialNumber" /></label>
      <label class="studio-field"><span>HUD label (private)</span><Input v-model="form.hudLabel" /></label>
      <label class="studio-field">
        <span>Title / ownership status</span>
        <select v-model="form.titleStatus" class="studio-select">
          <option value="">Select</option>
          <option v-for="o in TITLE_STATUS_OPTIONS" :key="o" :value="o">{{ o }}</option>
        </select>
      </label>
      <label class="studio-field">
        <span>Warranty status</span>
        <select v-model="form.warrantyStatus" class="studio-select">
          <option value="">Select</option>
          <option v-for="o in WARRANTY_STATUS_OPTIONS" :key="o" :value="o">{{ o }}</option>
        </select>
      </label>
      <label class="studio-field wide">
        <span>Additional identification</span>
        <textarea v-model="form.identityOther" rows="3" class="studio-textarea" />
      </label>
      <p class="studio-note">Private identification numbers are not displayed publicly.</p>
    </div>

    <div v-show="stepId === 'layout'" class="space-y-4">
      <div class="studio-fields">
        <label class="studio-field">
          <span>Bedrooms</span>
          <select v-model="form.beds" class="studio-select"><option value="" /><option v-for="o in BED_OPTIONS" :key="o" :value="o">{{ o }}</option></select>
        </label>
        <label class="studio-field">
          <span>Bathrooms</span>
          <select v-model="form.baths" class="studio-select"><option value="" /><option v-for="o in BATH_OPTIONS" :key="o" :value="o">{{ o }}</option></select>
        </label>
        <label class="studio-field"><span>Heated sq ft</span><Input v-model="form.sqft" /></label>
        <label class="studio-field"><span>Width (ft)</span><Input v-model="form.widthFeet" /></label>
        <label class="studio-field"><span>Length (ft)</span><Input v-model="form.lengthFeet" /></label>
        <label class="studio-field">
          <span>Sections</span>
          <select v-model="form.sections" class="studio-select"><option value="" /><option v-for="o in SECTION_OPTIONS" :key="o" :value="o">{{ o }}</option></select>
        </label>
        <label class="studio-field">
          <span>Ceiling height</span>
          <select v-model="form.ceilingHeight" class="studio-select"><option value="" /><option v-for="o in CEILING_OPTIONS" :key="o" :value="o">{{ o }}</option></select>
        </label>
        <label class="studio-field">
          <span>Stories</span>
          <select v-model="form.stories" class="studio-select"><option value="" /><option v-for="o in STORY_OPTIONS" :key="o" :value="o">{{ o }}</option></select>
        </label>
      </div>
      <StudioChoiceChips v-model="form.layoutFeatures" title="Floor plan features" :options="LAYOUT_FEATURES" multiple />
      <label class="studio-field wide"><span>Other layout</span><textarea v-model="form.layoutOther" rows="2" class="studio-textarea" /></label>
    </div>

    <div v-show="stepId === 'construction'" class="space-y-4">
      <div class="studio-fields">
        <label class="studio-field"><span>Exterior wall</span><Input v-model="form.exteriorWall" /></label>
        <label class="studio-field"><span>Stud spacing</span><Input v-model="form.wallSpacing" /></label>
        <label class="studio-field"><span>Interior wall finish</span><Input v-model="form.drywallFinish" /></label>
        <label class="studio-field"><span>Floor joists</span><Input v-model="form.floorJoist" /></label>
        <label class="studio-field"><span>Roof pitch</span><Input v-model="form.roofPitch" /></label>
        <label class="studio-field"><span>Foundation type</span><Input v-model="form.foundationType" /></label>
        <label class="studio-field"><span>Wind zone</span><Input v-model="form.windZone" /></label>
        <label class="studio-field"><span>Roof load (psf)</span><Input v-model="form.roofLoad" /></label>
      </div>
      <StudioChoiceChips v-model="form.constructionFeatures" title="Construction features" :options="CONSTRUCTION_FEATURES" multiple />
      <label class="studio-field wide"><span>Other construction</span><textarea v-model="form.constructionOther" rows="2" class="studio-textarea" /></label>
    </div>

    <div v-show="stepId === 'exterior'" class="space-y-4">
      <div class="studio-fields">
        <label class="studio-field"><span>Exterior siding</span><Input v-model="form.exteriorSiding" /></label>
        <label class="studio-field"><span>Siding color</span><Input v-model="form.sidingColor" /></label>
        <label class="studio-field"><span>Roof material</span><Input v-model="form.roofMaterial" /></label>
        <label class="studio-field"><span>Roof color</span><Input v-model="form.roofColor" /></label>
        <label class="studio-field"><span>Skirting</span><Input v-model="form.skirting" /></label>
        <label class="studio-field"><span>Window type</span><Input v-model="form.windowType" /></label>
      </div>
      <StudioChoiceChips v-model="form.exteriorFeatures" title="Exterior features" :options="EXTERIOR_FEATURES" multiple />
      <label class="studio-field wide"><span>Other exterior</span><textarea v-model="form.exteriorOther" rows="2" class="studio-textarea" /></label>
    </div>

    <div v-show="stepId === 'kitchen'" class="space-y-4">
      <div class="studio-fields">
        <label class="studio-field"><span>Cabinet construction</span><Input v-model="form.cabinetConstruction" /></label>
        <label class="studio-field"><span>Cabinet color</span><Input v-model="form.cabinetColor" /></label>
        <label class="studio-field"><span>Countertop</span><Input v-model="form.countertopMaterial" /></label>
        <label class="studio-field"><span>Island color</span><Input v-model="form.islandCabinetColor" /></label>
        <label class="studio-field"><span>Refrigerator</span><Input v-model="form.refrigerator" /></label>
        <label class="studio-field"><span>Range</span><Input v-model="form.rangeAppliance" /></label>
        <label class="studio-field"><span>Kitchen sink</span><Input v-model="form.kitchenSink" /></label>
        <label class="studio-field"><span>Appliance brand</span><Input v-model="form.applianceBrand" /></label>
      </div>
      <StudioChoiceChips v-model="form.kitchenFeatures" title="Kitchen features" :options="KITCHEN_FEATURES" multiple />
      <label class="studio-field wide"><span>Other kitchen</span><textarea v-model="form.kitchenOther" rows="2" class="studio-textarea" /></label>
    </div>

    <div v-show="stepId === 'interior'" class="space-y-4">
      <div class="studio-fields">
        <label class="studio-field"><span>Main flooring</span><Input v-model="form.mainFlooring" /></label>
        <label class="studio-field"><span>Bedroom flooring</span><Input v-model="form.bedroomFlooring" /></label>
        <label class="studio-field"><span>Primary shower</span><Input v-model="form.primaryShower" /></label>
        <label class="studio-field"><span>Primary bathtub</span><Input v-model="form.primaryBathtub" /></label>
        <label class="studio-field"><span>Hardware finish</span><Input v-model="form.hardwareFinish" /></label>
        <label class="studio-field"><span>Interior decor</span><Input v-model="form.interiorColor" /></label>
      </div>
      <StudioChoiceChips v-model="form.interiorFeatures" title="Interior features" :options="INTERIOR_FEATURES" multiple />
      <label class="studio-field wide"><span>Other interior</span><textarea v-model="form.interiorOther" rows="2" class="studio-textarea" /></label>
    </div>

    <div v-show="stepId === 'utilities'" class="space-y-4">
      <div class="studio-fields">
        <label class="studio-field"><span>Heating & cooling</span><Input v-model="form.heatingCooling" /></label>
        <label class="studio-field"><span>Water heater</span><Input v-model="form.waterHeater" /></label>
        <label class="studio-field"><span>Wall insulation R</span><Input v-model="form.wallInsulationR" /></label>
        <label class="studio-field"><span>Ceiling insulation R</span><Input v-model="form.roofInsulationR" /></label>
        <label class="studio-field"><span>Floor insulation R</span><Input v-model="form.floorInsulationR" /></label>
        <label class="studio-field"><span>Electrical service</span><Input v-model="form.electricalService" /></label>
        <label class="studio-field"><span>Energy certification</span><Input v-model="form.energyCertification" /></label>
      </div>
      <StudioChoiceChips v-model="form.utilityFeatures" title="Efficiency features" :options="UTILITY_FEATURES" multiple />
      <label class="studio-field wide"><span>Other utilities</span><textarea v-model="form.utilityOther" rows="2" class="studio-textarea" /></label>
    </div>

    <div v-show="stepId === 'site'" class="space-y-4">
      <div class="studio-fields">
        <label class="studio-field wide"><span>Street address *</span><Input v-model="form.address1" /></label>
        <label class="studio-field"><span>City *</span><Input v-model="form.city" /></label>
        <label class="studio-field">
          <span>State *</span>
          <select v-model="form.state" class="studio-select">
            <option v-for="st in US_STATES" :key="st" :value="st">{{ st }}</option>
          </select>
        </label>
        <label class="studio-field"><span>ZIP *</span><Input v-model="form.zip" /></label>
        <label class="studio-field"><span>County</span><Input v-model="form.county" /></label>
        <label class="studio-field"><span>Acreage</span><Input v-model="form.acreage" /></label>
        <label class="studio-field"><span>Parcel #</span><Input v-model="form.parcelNumber" /></label>
        <label class="studio-field"><span>Zoning</span><Input v-model="form.zoning" /></label>
        <label class="studio-field"><span>Land status</span><Input v-model="form.landStatus" /></label>
        <label class="studio-field"><span>Community / park</span><Input v-model="form.communityName" /></label>
        <label class="studio-field"><span>Lot rent ($/mo)</span><Input v-model="form.lotRentDollars" type="number" /></label>
        <label class="studio-field"><span>Water</span><Input v-model="form.waterSource" /></label>
        <label class="studio-field"><span>Sewer / septic</span><Input v-model="form.sewerSeptic" /></label>
        <label class="studio-field"><span>Perc test</span><Input v-model="form.percTestStatus" /></label>
        <label class="studio-field"><span>Road access</span><Input v-model="form.roadAccess" /></label>
      </div>
      <StudioChoiceChips v-model="form.siteFeatures" title="Site improvements" :options="SITE_FEATURES" multiple />
      <label class="studio-field wide"><span>Other site</span><textarea v-model="form.siteOther" rows="2" class="studio-textarea" /></label>
    </div>

    <div v-show="stepId === 'pricing'" class="space-y-4">
      <div class="studio-fields">
        <label class="studio-field"><span>Asking price ($) *</span><Input v-model="form.priceDollars" type="number" /></label>
        <label class="studio-field">
          <span>Price scope</span>
          <select v-model="form.priceScope" class="studio-select">
            <option value="">Select</option>
            <option v-for="o in PRICE_SCOPE_OPTIONS" :key="o" :value="o">{{ o }}</option>
          </select>
        </label>
        <label class="studio-field"><span>Deposit ($)</span><Input v-model="form.depositDollars" type="number" /></label>
        <label class="studio-field"><span>Availability date</span><Input v-model="form.readyDate" /></label>
        <label class="studio-field"><span>Delivery radius</span><Input v-model="form.deliveryRadius" /></label>
        <label class="studio-field">
          <span>Negotiable?</span>
          <select v-model="form.negotiableLabel" class="studio-select">
            <option value="">Select</option>
            <option v-for="o in NEGOTIABLE_OPTIONS" :key="o" :value="o">{{ o }}</option>
          </select>
        </label>
      </div>
      <StudioChoiceChips v-model="form.priceIncludes" title="Included in price" :options="PRICE_INCLUDES_OPTIONS" multiple />
      <StudioChoiceChips v-model="form.financingOptions" title="Financing options" :options="FINANCING_OPTIONS" multiple />
      <StudioChoiceChips v-model="form.enabledActions" title="Customer actions" :options="ENABLED_ACTIONS_OPTIONS" multiple />
      <label class="studio-field wide"><span>Pricing notes</span><textarea v-model="form.pricingNotes" rows="3" class="studio-textarea" /></label>
    </div>

    <div v-show="stepId === 'media'" class="space-y-4">
      <h3 class="studio-subhead">Home photography</h3>
      <div class="studio-upload">
        <label class="cursor-pointer block text-center">
          <strong>Upload photos</strong>
          <p class="text-xs text-muted-foreground">First image is the main photo.</p>
          <input type="file" accept="image/*" multiple class="mt-2 text-xs" :disabled="mediaBusy" @change="onPhotos" />
        </label>
      </div>
      <div class="flex flex-wrap gap-2">
        <div
          v-for="(img, index) in images"
          :key="img._id || img.storageId"
          class="group relative h-20 w-24 overflow-hidden rounded-md border-2"
          :class="index === 0 ? 'border-primary' : 'border-border'"
          draggable="true"
          @dragstart="onDragStart(index)"
          @dragover.prevent
          @drop.prevent="onDrop(index)"
        >
          <img :src="img.url" alt="" class="h-full w-full object-cover" />
          <button type="button" class="absolute inset-0 flex items-center justify-center bg-black/50 text-white opacity-0 group-hover:opacity-100" @click="emit('remove-photo', index)">✕</button>
        </div>
      </div>
      <StudioChoiceChips v-model="form.photoClassification" title="Photo classification" :options="PHOTO_CLASSIFICATION_OPTIONS" />
      <label class="studio-field wide"><span>Matterport URL</span><Input v-model="form.matterportUrl" /></label>
      <label class="studio-field wide"><span>Video URL</span><Input v-model="form.videoUrl" /></label>
      <label class="studio-field wide"><span>Description *</span><textarea v-model="form.description" rows="4" class="studio-textarea" /></label>
      <h3 class="studio-subhead">Documents</h3>
      <div class="studio-upload">
        <label class="cursor-pointer block text-center">
          <strong>Upload floor plans & specs</strong>
          <input type="file" multiple accept=".pdf,.png,.jpg,.jpeg" class="mt-2 text-xs" :disabled="mediaBusy" @change="onDocs" />
        </label>
      </div>
      <ul v-if="documents.length" class="space-y-1 text-sm">
        <li v-for="doc in documents" :key="doc._id" class="flex justify-between gap-2">
          <a :href="doc.url" target="_blank" rel="noopener" class="truncate text-primary">{{ doc.fileName }}</a>
          <button type="button" class="text-destructive text-xs" @click="doc._id && emit('remove-document', doc._id)">Remove</button>
        </li>
      </ul>
      <label class="flex gap-2 text-sm"><input v-model="form.attestRealPhotos" type="checkbox" class="mt-1" /> Real photos only (no AI renderings).</label>
      <label class="flex gap-2 text-sm"><input v-model="form.attestPhotoAuth" type="checkbox" class="mt-1" /> I have permission to publish media.</label>
    </div>

    <div v-show="stepId === 'review'" class="space-y-4">
      <div class="studio-summary">
        <img v-if="images[0]" :src="images[0].url" class="mb-3 h-40 w-full rounded-md object-cover" alt="" />
        <h3 class="text-lg font-bold">{{ form.title || 'Your listing' }}</h3>
        <p class="text-xl font-bold text-primary">{{ pricePreview }}</p>
        <div v-for="row in summaryRows" :key="row.label" class="studio-summary-row">
          <span>{{ row.label }}</span>
          <strong class="text-right">{{ row.value || '—' }}</strong>
        </div>
      </div>
      <label class="flex gap-2 text-sm"><input v-model="form.attestAccuracy" type="checkbox" /> Information is accurate.</label>
      <label class="flex gap-2 text-sm"><input v-model="form.attestAuthority" type="checkbox" /> I am authorized to list.</label>
      <label class="flex gap-2 text-sm"><input v-model="form.attestTerms" type="checkbox" /> I agree to listing standards.</label>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import Input from '@/components/ui/Input.vue'
import StudioChoiceChips from './StudioChoiceChips.vue'
import StudioTileGrid from './StudioTileGrid.vue'
import type { ListingStudioForm } from '@/lib/listingStudioForm'
import type { StudioStepId } from '@/lib/listingStudioOptions'
import {
  SELLER_ROLE_TILES,
  TRANSACTION_OPTIONS,
  PROPERTY_TYPE_TILES,
  CONDITION_OPTIONS,
  PROPERTY_SCOPE_OPTIONS,
  INVENTORY_TYPE_OPTIONS,
  TITLE_STATUS_OPTIONS,
  WARRANTY_STATUS_OPTIONS,
  BED_OPTIONS,
  BATH_OPTIONS,
  SECTION_OPTIONS,
  CEILING_OPTIONS,
  STORY_OPTIONS,
  LAYOUT_FEATURES,
  CONSTRUCTION_FEATURES,
  EXTERIOR_FEATURES,
  KITCHEN_FEATURES,
  INTERIOR_FEATURES,
  UTILITY_FEATURES,
  SITE_FEATURES,
  PRICE_SCOPE_OPTIONS,
  NEGOTIABLE_OPTIONS,
  PRICE_INCLUDES_OPTIONS,
  FINANCING_OPTIONS,
  ENABLED_ACTIONS_OPTIONS,
  PHOTO_CLASSIFICATION_OPTIONS,
  assetTypeLabel,
  transactionLabel,
} from '@/lib/listingStudioOptions'
import { US_STATES } from '@/lib/listingFormat'
import type { ListingDocumentRow, ListingImageRow } from '@/composables/useListingMedia'

const props = defineProps<{
  stepId: StudioStepId
  form: ListingStudioForm
  titleError?: boolean
  images: ListingImageRow[]
  documents: ListingDocumentRow[]
  mediaBusy?: boolean
}>()

const emit = defineEmits<{
  'remove-photo': [number]
  'remove-document': [string]
  photos: [FileList]
  documents: [FileList]
  drop: [number]
  'drag-start': [number]
}>()

const sellerTiles = SELLER_ROLE_TILES.map((t) => ({ value: t.value, description: t.description }))
const propertyTiles = PROPERTY_TYPE_TILES.map((t) => ({
  value: t.value,
  label: t.label,
  description: t.description,
}))
const transactionLabels = TRANSACTION_OPTIONS.map((t) => t.label)

const transactionChip = computed(() => transactionLabel(props.form.listingType))

function onTransactionChip(label: string | string[]) {
  if (typeof label !== 'string') return
  const row = TRANSACTION_OPTIONS.find((t) => t.label === label)
  if (row) props.form.listingType = row.value
}

const pricePreview = computed(() => {
  const n = Number(String(props.form.priceDollars).replace(/,/g, ''))
  if (!n) return 'Price not entered'
  return `$${n.toLocaleString()}`
})

const summaryRows = computed(() => [
  { label: 'Property type', value: assetTypeLabel(props.form.assetType) },
  { label: 'Transaction', value: transactionLabel(props.form.listingType) },
  { label: 'Beds / baths', value: [props.form.beds, props.form.baths].filter(Boolean).join(' / ') },
  { label: 'Sq ft', value: props.form.sqft },
  { label: 'Location', value: [props.form.city, props.form.state].filter(Boolean).join(', ') },
  { label: 'Photos', value: `${props.images.length} uploaded` },
])

function onPhotos(e: Event) {
  const input = e.target as HTMLInputElement
  if (input.files?.length) emit('photos', input.files)
  input.value = ''
}

function onDocs(e: Event) {
  const input = e.target as HTMLInputElement
  if (input.files?.length) emit('documents', input.files)
  input.value = ''
}

function onDragStart(index: number) {
  emit('drag-start', index)
}

function onDrop(index: number) {
  emit('drop', index)
}
</script>