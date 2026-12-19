import { createStore } from '../lib/store'

export type Settings = {
  /** API anahtarı olsa bile demo çıktılarını kullan (ör. sahnede internet yoksa) */
  forceDemo: boolean
}

export const settingsStore = createStore<Settings>('acc:settings', { forceDemo: false })
