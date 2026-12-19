/**
 * Tarayıcı → yerel API sunucusu. Tarayıcı hiçbir zaman API anahtarı görmez.
 * Sunucuya hiç ulaşılamazsa (ör. sunucu kapalı) önceden hazırlanmış demo
 * çıktısı kullanılır ve bu durum açıkça bildirilir.
 */
import { demoOutputs } from '../shared/demo-outputs'
import type { GenerateResponse, ModuleId, ModuleInput } from '../shared/schemas'
import { settingsStore } from './settings'

export class ApiError extends Error {}

export async function generate<M extends ModuleId>(moduleId: M, input: ModuleInput<M>): Promise<GenerateResponse<M>> {
  const started = performance.now()
  let res: Response
  try {
    res = await fetch(`/api/generate/${moduleId}`, {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        ...(settingsStore.get().forceDemo ? { 'x-demo-mode': 'force' } : {}),
      },
      body: JSON.stringify(input),
    })
  } catch {
    return offlineDemo(moduleId, started)
  }

  // Vite proxy, API sunucusu kapalıyken 5xx döndürür
  if (res.status >= 500) return offlineDemo(moduleId, started)

  const data = await res.json().catch(() => null)
  if (!res.ok) throw new ApiError(data?.error ?? 'İstek işlenemedi.')
  return data as GenerateResponse<M>
}

function offlineDemo<M extends ModuleId>(moduleId: M, started: number): GenerateResponse<M> {
  return {
    mode: 'demo',
    notice: 'API sunucusuna ulaşılamadı (npm run dev çalışıyor mu?). Önceden hazırlanmış bir örnek çıktı gösteriliyor.',
    durationMs: Math.round(performance.now() - started),
    output: demoOutputs[moduleId],
  }
}

export type Health = { mode: 'live' | 'demo'; model: string; effort: string } | { mode: 'offline' }

export async function fetchHealth(): Promise<Health> {
  try {
    const res = await fetch('/api/health')
    if (!res.ok) return { mode: 'offline' }
    return (await res.json()) as Health
  } catch {
    return { mode: 'offline' }
  }
}
