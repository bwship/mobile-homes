<template>
  <div v-if="open" class="fixed inset-0 z-[70] flex justify-end">
    <div class="absolute inset-0 bg-black/40" @click="emit('close')" />
    <div
      class="relative flex h-full w-full max-w-none flex-col bg-background shadow-xl sm:max-w-lg sm:border-l sm:border-border"
    >
      <div class="flex items-start justify-between gap-3 border-b border-border px-4 py-3">
        <div class="min-w-0">
          <h2 class="text-base font-semibold">Edit — {{ title }}</h2>
          <router-link
            v-if="listing?._id"
            :to="`/listings/${listing._id}/studio`"
            class="mt-1 inline-block text-xs font-semibold text-primary hover:underline"
            @click="emit('close')"
          >
            Open full Listing Studio
          </router-link>
        </div>
        <button
          type="button"
          class="shrink-0 rounded-lg px-2 py-1 text-sm font-semibold text-muted-foreground hover:bg-muted"
          @click="emit('close')"
        >
          Close
        </button>
      </div>
      <div class="min-h-0 flex-1 overflow-y-auto px-4 py-4">
        <ListingStudioSteps
          v-if="section"
          :step-id="section"
          :form="form"
          :images="images"
          :documents="documents"
          :media-busy="mediaBusy"
          @photos="onPhotos"
          @documents="onDocs"
          @remove-photo="removePhoto"
          @remove-document="removeDoc"
          @drag-start="(i) => (media.dragFrom.value = i)"
          @drop="onDrop"
        />
        <p v-if="error" class="mt-2 text-sm text-destructive">{{ error }}</p>
      </div>
      <div class="section-editor-foot flex gap-2 border-t border-border p-4">
        <Button variant="outline" class="flex-1" @click="emit('close')">Cancel</Button>
        <Button class="flex-1" :loading="saving" loading-text="Saving…" @click="save">Save section</Button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref, watch } from 'vue'
import Button from '@/components/ui/Button.vue'
import ListingStudioSteps from '@/components/listings/studio/ListingStudioSteps.vue'
import { STUDIO_STEPS, type StudioStepId } from '@/lib/listingStudioOptions'
import { listingToStudioForm, studioFormToApiPayload } from '@/lib/listingStudioForm'
import { geocodeAddress } from '@/lib/geocode'
import { convex } from '@/lib/convex'
import { api } from '@/lib/convex-generated'
import { useListingMedia } from '@/composables/useListingMedia'

const props = defineProps<{
  open: boolean
  section: StudioStepId | null
  listing: any | null
  userEmail: string
}>()

const emit = defineEmits<{ close: []; saved: [] }>()

const form = reactive(listingToStudioForm(props.listing ?? {}))
const saving = ref(false)
const error = ref<string | null>(null)

const listingId = computed(() => props.listing?._id ?? null)
const media = useListingMedia(props.userEmail, () => listingId.value)
const images = computed(() => media.images.value)
const documents = computed(() => media.documents.value)
const mediaBusy = computed(() => media.busy.value)

const title = computed(() => STUDIO_STEPS.find((s) => s.id === props.section)?.title ?? '')

watch(
  () => [props.open, props.listing, props.section] as const,
  () => {
    if (!props.open || !props.listing) return
    Object.assign(form, listingToStudioForm(props.listing))
    media.syncFromListing(props.listing)
    error.value = null
  },
  { immediate: true },
)

async function save() {
  if (!props.listing?._id || !props.section) return
  saving.value = true
  error.value = null
  try {
    let geo: { lat: number; lng: number } | undefined
    if (props.section === 'site' && form.address1.trim()) {
      geo = await geocodeAddress(`${form.address1}, ${form.city}, ${form.state} ${form.zip}`)
    }
    const payload = studioFormToApiPayload(form, { geocode: geo })
    const { details, ...top } = payload
    await convex.mutation(api.listings.updateListingSection, {
      userEmail: props.userEmail,
      listingId: props.listing._id,
      section: props.section,
      patch: top as any,
      detailsPatch: details as any,
    })
    emit('saved')
    emit('close')
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Could not save'
  } finally {
    saving.value = false
  }
}

async function onPhotos(files: FileList) {
  await media.addPhotos(files)
}

async function onDocs(files: FileList) {
  for (const file of Array.from(files)) {
    const kind = file.name.toLowerCase().includes('floor') ? 'floorplan' : 'spec'
    await media.addDocument(file, kind as 'floorplan' | 'spec')
  }
}

function removePhoto(i: number) {
  void media.removePhoto(i)
}

function removeDoc(id: string) {
  void media.removeDocument(id)
}

function onDrop(index: number) {
  void media.onDrop(index)
}
</script>

<style scoped>
.section-editor-foot {
  padding-bottom: max(1rem, env(safe-area-inset-bottom));
}
</style>