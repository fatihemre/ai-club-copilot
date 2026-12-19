/**
 * Bağımlılıksız, küçük hash router: #/communication → "communication"
 */
import { useSyncExternalStore } from 'react'

function read() {
  return window.location.hash.replace(/^#\/?/, '') || 'dashboard'
}

function subscribe(cb: () => void) {
  window.addEventListener('hashchange', cb)
  return () => window.removeEventListener('hashchange', cb)
}

export function useRoute() {
  return useSyncExternalStore(subscribe, read)
}

export function navigate(path: string) {
  window.location.hash = `/${path}`
  window.scrollTo({ top: 0 })
}
