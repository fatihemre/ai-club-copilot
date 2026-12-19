/**
 * Bir modülün AI çağrısını yöneten hook: yükleniyor / sonuç / hata durumları
 * ve "son oluşturulanlar" kaydı.
 */
import { useCallback, useRef, useState } from 'react'
import type { GenerateResponse, ModuleId, ModuleInput } from '../shared/schemas'
import { ApiError, generate } from './api'
import { addHistory } from './history'

export function useGenerate<M extends ModuleId>(moduleId: M, historyTitle: (input: ModuleInput<M>) => string) {
  const [result, setResult] = useState<GenerateResponse<M> | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const titleRef = useRef(historyTitle)
  titleRef.current = historyTitle

  const run = useCallback(
    async (input: ModuleInput<M>) => {
      setLoading(true)
      setError(null)
      try {
        const res = await generate(moduleId, input)
        setResult(res)
        addHistory({ moduleId, title: titleRef.current(input), mode: res.mode })
      } catch (err) {
        setError(err instanceof ApiError ? err.message : 'Beklenmeyen bir hata oluştu. Lütfen tekrar deneyin.')
      } finally {
        setLoading(false)
      }
    },
    [moduleId],
  )

  const reset = useCallback(() => {
    setResult(null)
    setError(null)
  }, [])

  return { result, loading, error, run, reset }
}
