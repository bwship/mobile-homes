import { ref } from 'vue'
import { convex } from '@/lib/convex'
import { api } from '@/lib/convex-generated'

export type ListingImageRow = {
  _id?: string
  storageId: string
  url: string
}

export type ListingDocumentRow = {
  _id?: string
  storageId: string
  url: string
  fileName: string
  kind: 'floorplan' | 'spec' | 'other'
}

export function useListingMedia(userEmail: string, listingId: () => string | null) {
  const images = ref<ListingImageRow[]>([])
  const documents = ref<ListingDocumentRow[]>([])
  const busy = ref(false)
  const error = ref<string | null>(null)
  const dragFrom = ref<number | null>(null)

  function syncFromListing(listing: any) {
    const rows = Array.isArray(listing?.images) ? [...listing.images] : []
    rows.sort((a: any, b: any) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0))
    images.value = rows
      .filter((img: any) => img.url && img.storageId)
      .map((img: any) => ({ _id: img._id, storageId: img.storageId, url: img.url }))

    const docs = Array.isArray(listing?.documents) ? listing.documents : []
    documents.value = docs.map((d: any) => ({
      _id: d._id,
      storageId: d.storageId,
      url: d.url,
      fileName: d.fileName,
      kind: d.kind,
    }))
  }

  async function uploadFile(file: File) {
    const uploadUrl = await convex.mutation(api.files.generateUploadUrl, {})
    const res = await fetch(uploadUrl, { method: 'POST', body: file })
    if (!res.ok) throw new Error(`Upload failed (${res.status})`)
    const responseText = await res.text()
    let storageId: string
    try {
      const parsed = JSON.parse(responseText)
      storageId = parsed.storageId || parsed
    } catch {
      storageId = responseText
    }
    storageId = String(storageId).trim()
    const url = await convex.query(api.files.getFileUrl, { storageId: storageId as any })
    if (!url) throw new Error('Could not resolve file URL')
    return { storageId, url }
  }

  async function addPhotos(files: FileList | File[]) {
    const id = listingId()
    if (!id) {
      error.value = 'Save a draft before uploading photos.'
      return
    }
    busy.value = true
    error.value = null
    try {
      const list = Array.from(files)
      const start = images.value.length
      for (let i = 0; i < list.length; i += 1) {
        const uploaded = await uploadFile(list[i])
        const imageId = await convex.mutation(api.listings.addListingImage, {
          userEmail,
          listingId: id as any,
          storageId: uploaded.storageId as any,
          sortOrder: start + i,
        })
        images.value.push({
          _id: imageId as string,
          storageId: uploaded.storageId,
          url: uploaded.url,
        })
      }
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Photo upload failed'
    } finally {
      busy.value = false
    }
  }

  async function removePhoto(index: number) {
    const img = images.value[index]
    if (!img?._id) return
    busy.value = true
    try {
      await convex.mutation(api.listings.removeListingImage, {
        userEmail,
        imageId: img._id as any,
      })
      images.value.splice(index, 1)
      await persistOrder()
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Could not remove photo'
    } finally {
      busy.value = false
    }
  }

  async function persistOrder() {
    const id = listingId()
    if (!id) return
    const orderedImageIds = images.value.map((img) => img._id).filter(Boolean) as string[]
    if (!orderedImageIds.length) return
    await convex.mutation(api.listings.reorderListingImages, {
      userEmail,
      listingId: id as any,
      orderedImageIds: orderedImageIds as any,
    })
  }

  async function onDrop(targetIndex: number) {
    const from = dragFrom.value
    dragFrom.value = null
    if (from == null || from === targetIndex) return
    const next = [...images.value]
    const [moved] = next.splice(from, 1)
    next.splice(targetIndex, 0, moved)
    images.value = next
    busy.value = true
    try {
      await persistOrder()
    } finally {
      busy.value = false
    }
  }

  async function addDocument(file: File, kind: ListingDocumentRow['kind']) {
    const id = listingId()
    if (!id) {
      error.value = 'Save a draft before uploading documents.'
      return
    }
    busy.value = true
    error.value = null
    try {
      const uploaded = await uploadFile(file)
      const docId = await convex.mutation(api.listings.addListingDocument, {
        userEmail,
        listingId: id as any,
        storageId: uploaded.storageId as any,
        fileName: file.name,
        kind,
      })
      documents.value.push({
        _id: docId as string,
        storageId: uploaded.storageId,
        url: uploaded.url,
        fileName: file.name,
        kind,
      })
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Document upload failed'
    } finally {
      busy.value = false
    }
  }

  async function removeDocument(docId: string) {
    busy.value = true
    try {
      await convex.mutation(api.listings.removeListingDocument, {
        userEmail,
        documentId: docId as any,
      })
      documents.value = documents.value.filter((d) => d._id !== docId)
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Could not remove document'
    } finally {
      busy.value = false
    }
  }

  return {
    images,
    documents,
    busy,
    error,
    dragFrom,
    syncFromListing,
    addPhotos,
    removePhoto,
    onDrop,
    addDocument,
    removeDocument,
  }
}