/**
 * localStorage'a yazan çok küçük bir global durum yardımcısı.
 */
import { useSyncExternalStore } from 'react'

export function createStore<T>(key: string, initial: T) {
  let value: T = initial
  try {
    const raw = localStorage.getItem(key)
    if (raw) value = JSON.parse(raw) as T
  } catch {
    /* bozuk kayıt: varsayılanla devam */
  }
  const listeners = new Set<() => void>()

  return {
    get: () => value,
    set(next: T | ((prev: T) => T)) {
      value = typeof next === 'function' ? (next as (p: T) => T)(value) : next
      localStorage.setItem(key, JSON.stringify(value))
      listeners.forEach((l) => l())
    },
    subscribe(l: () => void) {
      listeners.add(l)
      return () => listeners.delete(l)
    },
    use(): T {
      return useSyncExternalStore(this.subscribe, this.get)
    },
  }
}
