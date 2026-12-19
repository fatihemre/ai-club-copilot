/**
 * Son oluşturulan çıktılar (yalnızca bu tarayıcıda, localStorage'da tutulur).
 */
import { createStore } from '../lib/store'
import type { ModuleId } from '../shared/schemas'

export type HistoryItem = {
  id: string
  moduleId: ModuleId
  title: string
  mode: 'live' | 'demo'
  createdAt: string
}

export const historyStore = createStore<HistoryItem[]>('acc:history', [])

export function addHistory(item: Omit<HistoryItem, 'id' | 'createdAt'>) {
  historyStore.set((prev) =>
    [{ ...item, id: crypto.randomUUID(), createdAt: new Date().toISOString() }, ...prev].slice(0, 12),
  )
}
