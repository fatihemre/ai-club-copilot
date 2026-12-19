/**
 * Modüller arası veri aktarımı (iş akışı zinciri).
 * Ör. Toplantı Asistanı → İletişim Asistanı: toplantıdaki etkinlik bilgisi
 * duyuru formuna aktarılır ve istenirse otomatik çalıştırılır.
 */
import { useEffect, useRef } from 'react'
import type { ModuleId, ModuleInput } from '../shared/schemas'

export type Handoff<M extends ModuleId> = { input: Partial<ModuleInput<M>>; autoRun?: boolean; from?: string }

const KEY = (id: ModuleId) => `acc:handoff:${id}`

export function sendTo<M extends ModuleId>(id: M, handoff: Handoff<M>) {
  sessionStorage.setItem(KEY(id), JSON.stringify(handoff))
}

/** Bekleyen aktarımı bir kez okur ve siler */
export function takeHandoff<M extends ModuleId>(id: M): Handoff<M> | null {
  const raw = sessionStorage.getItem(KEY(id))
  if (!raw) return null
  sessionStorage.removeItem(KEY(id))
  try {
    return JSON.parse(raw) as Handoff<M>
  } catch {
    return null
  }
}

/**
 * Sayfa açıldığında bekleyen aktarımı bir kez uygular.
 * Kullanım: useHandoff('meeting', (h) => { setInput({...}); if (h.autoRun) run(...) })
 */
export function useHandoff<M extends ModuleId>(id: M, onReceive: (handoff: Handoff<M>) => void) {
  const done = useRef(false)
  const cb = useRef(onReceive)
  cb.current = onReceive
  useEffect(() => {
    if (done.current) return
    done.current = true
    const h = takeHandoff(id)
    if (h) cb.current(h)
  }, [id])
}
