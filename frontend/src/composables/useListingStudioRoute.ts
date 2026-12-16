import { computed } from 'vue'
import { useRoute } from 'vue-router'

export function useListingStudioRoute() {
  const route = useRoute()
  return computed(
    () => route.path === '/listings/new' || /\/listings\/[^/]+\/studio$/.test(route.path),
  )
}