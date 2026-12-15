import { onMounted, onUnmounted, ref } from 'vue'

const QUERY = '(max-width: 1023px)'

export function useIsMobile() {
  const isMobile = ref(false)

  let mql: MediaQueryList | null = null

  function sync() {
    isMobile.value = mql?.matches ?? false
  }

  onMounted(() => {
    mql = window.matchMedia(QUERY)
    sync()
    mql.addEventListener('change', sync)
  })

  onUnmounted(() => {
    mql?.removeEventListener('change', sync)
  })

  return { isMobile }
}