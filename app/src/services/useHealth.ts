import { useEffect, useState } from 'react'
import { fetchHealth, type Health } from './api'

export function useHealth() {
  const [health, setHealth] = useState<Health | null>(null)
  useEffect(() => {
    let alive = true
    const load = () => fetchHealth().then((h) => alive && setHealth(h))
    load()
    const t = setInterval(load, 15_000)
    return () => {
      alive = false
      clearInterval(t)
    }
  }, [])
  return health
}
