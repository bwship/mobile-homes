<template>
  <div class="listing-studio -mx-4 flex min-h-[calc(100dvh-3.5rem)] flex-col bg-muted/30 sm:mx-0 sm:min-h-[calc(100dvh-4rem)]">
    <div class="studio-head shrink-0 px-4 py-4 sm:px-6">
      <div class="mx-auto flex max-w-5xl items-center justify-between gap-4">
        <div>
          <BrandLogo size="sm" />
          <p class="text-[10px] font-semibold tracking-widest text-muted-foreground">LISTING STUDIO</p>
        </div>
        <p class="text-xs text-muted-foreground">{{ finished ? 'Submitted' : listingId ? 'Draft' : 'New listing' }}</p>
      </div>
      <div class="mx-auto mt-3 h-1 max-w-5xl overflow-hidden rounded-full bg-border">
        <div class="h-full bg-primary transition-all" :style="{ width: `${progress}%` }" />
      </div>
    </div>

    <div v-if="finished" class="mx-auto max-w-lg flex-1 space-y-4 px-4 py-16 text-center">
      <div class="text-5xl text-primary">✓</div>
      <h2 class="text-2xl font-bold">Listing submitted for review</h2>
      <p class="text-muted-foreground">The review team will verify your listing and notify you of its status.</p>
      <router-link v-if="listingId" :to="`/listings/${listingId}`" class="font-semibold text-primary hover:underline">
        View listing
      </router-link>
    </div>
    <template v-else>
      <div class="mx-auto grid w-full max-w-5xl flex-1 grid-cols-1 gap-0 lg:grid-cols-[175px_1fr]">
        <aside class="hidden border-r border-border bg-card px-2 py-4 lg:block">
          <p class="mb-2 px-2 text-[10px] font-semibold text-muted-foreground">CREATE YOUR LISTING</p>
          <button
            v-for="(s, i) in STUDIO_STEPS"
            :key="s.id"
            type="button"
            class="studio-nav"
            :class="step === i && 'studio-nav-active'"
            @click="goToStep(i)"
          >
            <span class="studio-nav-num">{{ i + 1 }}</span>
            <span class="truncate">{{ s.title }}</span>
          </button>
        </aside>

        <main class="min-w-0 px-4 py-5 sm:px-6">
          <p class="text-[11px] text-muted-foreground">STEP {{ step + 1 }} OF {{ STUDIO_STEPS.length }}</p>
          <h1 class="mt-1 text-2xl font-bold tracking-tight">{{ currentStep.title }}</h1>
          <p class="mt-1 text-sm text-muted-foreground">{{ currentStep.description }}</p>

          <div class="mb-4 mt-4 lg:hidden">
            <select v-model.number="step" class="studio-select w-full" @change="notice = ''">
              <option v-for="(s, i) in STUDIO_STEPS" :key="s.id" :value="i">{{ i + 1 }}. {{ s.title }}</option>
            </select>
          </div>

          <ListingStudioSteps
            :step-id="currentStep.id"
            :form="form"
            :images="media.images.value"
            :documents="media.documents.value"
            :media-busy="media.busy.value"
            @photos="onPhotos"
            @documents="onDocs"
            @remove-photo="media.removePhoto"
            @remove-document="media.removeDocument"
            @drag-start="(i) => (media.dragFrom.value = i)"
            @drop="media.onDrop"
          />

          <p v-if="notice" class="studio-note mt-4">{{ notice }}</p>
          <p v-if="error" class="mt-2 text-sm text-destructive">{{ error }}</p>
        </main>
      </div>

      <div class="sticky bottom-0 z-10 border-t border-border bg-card px-4 py-3 sm:px-6">
        <div class="mx-auto flex max-w-5xl gap-2">
          <Button type="button" variant="outline" class="flex-1 sm:flex-none" :disabled="step === 0 || saving" @click="back">Back</Button>
          <Button type="button" variant="outline" class="flex-1 sm:flex-none" :loading="saving" loading-text="Saving…" @click="saveDraft">Save draft</Button>
          <Button type="button" class="flex-[2]" :loading="saving" :loading-text="step === STUDIO_STEPS.length - 1 ? 'Submitting…' : 'Saving…'" @click="continueStep">
            {{ step === STUDIO_STEPS.length - 1 ? 'Submit for review' : 'Continue →' }}
          </Button>
        </div>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import BrandLogo from '@/components/BrandLogo.vue'
import Button from '@/components/ui/Button.vue'
import ListingStudioSteps from './ListingStudioSteps.vue'
import { STUDIO_STEPS } from '@/lib/listingStudioOptions'
import {
  draftListingAddressFields,
  emptyStudioForm,
  listingToStudioForm,
  studioFormToApiPayload,
  validateStudioStep,
} from '@/lib/listingStudioForm'
import { convex } from '@/lib/convex'
import { api } from '@/lib/convex-generated'
import { geocodeAddress } from '@/lib/geocode'
import { useListingMedia } from '@/composables/useListingMedia'
import { useUserStore } from '@/stores/user'

const props = defineProps<{
  listingId?: string | null
  organizationId?: string | null
}>()

const router = useRouter()
const userStore = useUserStore()
const userEmail = computed(() => userStore.user?.email ?? '')

const step = ref(0)
const listingId = ref<string | null>(props.listingId ?? null)
const form = reactive(emptyStudioForm())
const saving = ref(false)
const error = ref<string | null>(null)
const notice = ref('')
const finished = ref(false)
const loading = ref(!!props.listingId)

const media = useListingMedia(userEmail.value, () => listingId.value)

const currentStep = computed(() => STUDIO_STEPS[step.value])
const progress = computed(() => ((step.value + 1) / STUDIO_STEPS.length) * 100)

watch(
  () => props.listingId,
  (id) => {
    if (id) listingId.value = id
  },
)

watch(
  () => form.title,
  () => {
    error.value = null
  },
)

onMounted(async () => {
  if (!userEmail.value) return
  if (props.listingId) {
    try {
      const listing = await convex.query(api.listings.getListingForStudio, {
        userEmail: userEmail.value,
        listingId: props.listingId as any,
      })
      if (listing) {
        Object.assign(form, listingToStudioForm(listing))
        media.syncFromListing(listing)
      }
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Could not load listing'
    } finally {
      loading.value = false
    }
  }
})

function goToStep(i: number) {
  step.value = i
  notice.value = ''
  error.value = null
}

function back() {
  step.value = Math.max(0, step.value - 1)
  notice.value = ''
  error.value = null
}

async function ensureListingId(): Promise<string | null> {
  if (listingId.value) return listingId.value
  if (!form.title.trim()) return null
  const payload = studioFormToApiPayload(form)
  const draftAddress = draftListingAddressFields(form)
  const id = await convex.mutation(api.listings.createListing, {
    userEmail: userEmail.value,
    draft: true,
    organizationId: props.organizationId as any,
    ...payload,
    priceCents: payload.priceCents || 0,
    ...draftAddress,
  } as any)
  listingId.value = id as string
  if (!props.listingId) {
    router.replace({ path: `/listings/${id}/studio`, query: router.currentRoute.value.query })
  }
  return listingId.value
}

async function persist(geocode = false) {
  const id = await ensureListingId()
  if (!id) {
    // No server row yet — fine until they add a title and save/continue.
    return !form.title.trim()
  }

  let geo: { lat: number; lng: number } | undefined
  if (geocode && form.address1.trim() && form.city.trim()) {
    geo = await geocodeAddress(`${form.address1}, ${form.city}, ${form.state} ${form.zip}`)
  }

  const payload = studioFormToApiPayload(form, { geocode: geo })
  await convex.mutation(api.listings.updateListing, {
    userEmail: userEmail.value,
    listingId: id as any,
    ...payload,
    detailsMerge: true,
  })
  return true
}

async function saveDraft() {
  saving.value = true
  error.value = null
  notice.value = ''
  try {
    if (!listingId.value && !form.title.trim()) {
      return
    }
    const ok = await persist(step.value >= STUDIO_STEPS.findIndex((s) => s.id === 'site'))
    if (ok) notice.value = 'Draft saved.'
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Could not save draft'
  } finally {
    saving.value = false
  }
}

async function continueStep() {
  const stepId = currentStep.value.id
  const validation = validateStudioStep(stepId, form)
  if (validation) {
    notice.value = validation
    return
  }

  saving.value = true
  error.value = null
  notice.value = ''
  try {
    const geocode = stepId === 'site'
    const ok = await persist(geocode)
    if (!ok) return

    if (stepId === 'review') {
      finished.value = true
      notice.value = ''
      return
    }

    step.value += 1
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Could not save'
  } finally {
    saving.value = false
  }
}

async function onPhotos(files: FileList) {
  if (!listingId.value) {
    const ok = await persist(false)
    if (!ok) return
  }
  await media.addPhotos(files)
}

async function onDocs(files: FileList) {
  if (!listingId.value) {
    const ok = await persist(false)
    if (!ok) return
  }
  for (const file of Array.from(files)) {
    const kind = file.name.toLowerCase().includes('floor') ? 'floorplan' : 'spec'
    await media.addDocument(file, kind as 'floorplan' | 'spec')
  }
}
</script>

<style scoped>
.studio-head {
  background: #101820;
  color: #fff;
}
.studio-head :deep(.text-foreground) {
  color: #fff;
}
.studio-nav {
  display: flex;
  width: 100%;
  align-items: center;
  gap: 8px;
  border-radius: 7px;
  padding: 10px 8px;
  font-size: 11px;
  color: hsl(var(--muted-foreground));
  text-align: left;
}
.studio-nav-active {
  background: hsl(var(--muted));
  color: hsl(var(--primary));
  font-weight: 700;
}
.studio-nav-num {
  display: grid;
  height: 21px;
  width: 21px;
  flex-shrink: 0;
  place-items: center;
  border-radius: 9999px;
  border: 1px solid hsl(var(--border));
  font-size: 10px;
}
.studio-nav-active .studio-nav-num {
  background: hsl(var(--primary));
  color: hsl(var(--primary-foreground));
  border-color: transparent;
}
</style>

<style>
.studio-fields {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
  margin-top: 16px;
}
.studio-field {
  display: block;
  font-size: 11px;
  font-weight: 600;
}
.studio-field.wide {
  grid-column: 1 / -1;
}
.studio-field > span {
  display: block;
  margin-bottom: 6px;
}
.studio-select,
.studio-textarea {
  width: 100%;
  border-radius: 6px;
  border: 1px solid hsl(var(--border));
  background: hsl(var(--background));
  padding: 10px;
  font-size: 13px;
}
.studio-chip {
  border-radius: 6px;
  border: 1px solid hsl(var(--border));
  background: hsl(var(--card));
  padding: 8px 11px;
  font-size: 11px;
}
.studio-chip-on {
  border-color: hsl(var(--primary));
  background: hsl(var(--muted));
  color: hsl(var(--primary));
  font-weight: 600;
}
.studio-tile {
  border-radius: 9px;
  border: 1px solid hsl(var(--border));
  background: hsl(var(--card));
  padding: 14px 12px;
}
.studio-tile-on {
  border: 2px solid hsl(var(--primary));
  background: hsl(var(--muted) / 0.5);
  padding: 13px 11px;
}
.studio-subhead {
  margin: 16px 0 8px;
  font-size: 14px;
  font-weight: 600;
}
.studio-note {
  border-radius: 8px;
  border: 1px solid hsl(var(--border));
  background: hsl(var(--muted) / 0.4);
  padding: 12px;
  font-size: 11px;
  line-height: 1.6;
}
.studio-upload {
  margin: 12px 0;
  border-radius: 10px;
  border: 2px dashed hsl(var(--border));
  background: hsl(var(--card));
  padding: 20px 12px;
}
.studio-summary {
  border-radius: 8px;
  border: 1px solid hsl(var(--border));
  background: hsl(var(--card));
  padding: 15px;
}
.studio-summary-row {
  display: flex;
  justify-content: space-between;
  gap: 10px;
  border-bottom: 1px solid hsl(var(--border));
  padding: 9px 0;
  font-size: 12px;
}
.studio-summary-row span {
  color: hsl(var(--muted-foreground));
}
@media (max-width: 560px) {
  .studio-fields {
    grid-template-columns: 1fr;
  }
}
</style>