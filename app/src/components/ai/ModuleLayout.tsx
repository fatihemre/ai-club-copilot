import { RotateCcw, Sparkles, WandSparkles } from 'lucide-react'
import type { FormEvent, ReactNode } from 'react'
import type { GenerateResponse } from '../../shared/schemas'
import type { ModuleMeta } from '../../modules/meta'
import { Button } from '../ui/Button'
import { Card, CardHeader } from '../ui/Card'
import { PageHeader } from '../ui/PageHeader'
import { ResultBanner } from './ResultBanner'
import { EmptyOutput, ErrorNotice, LoadingOutput } from './States'

/**
 * Tüm AI modüllerinin ortak sayfa iskeleti:
 *   solda form (girdi)  ·  sağda çıktı (boş / yükleniyor / sonuç / hata)
 * Yeni bir modül yalnızca form alanlarını ve sonucu nasıl göstereceğini verir.
 */
export function ModuleLayout<R extends GenerateResponse>({
  meta,
  form,
  onSubmit,
  onFillExample,
  submitLabel,
  loading,
  error,
  result,
  loadingSteps,
  emptyHint,
  children,
}: {
  meta: ModuleMeta
  form: ReactNode
  onSubmit: () => void
  onFillExample: () => void
  submitLabel: string
  loading: boolean
  error: string | null
  result: R | null
  loadingSteps: string[]
  emptyHint: string
  /** Sonuç geldiğinde çıktı kartları */
  children?: ReactNode
}) {
  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (!loading) onSubmit()
  }

  return (
    <div>
      <PageHeader kicker={`${meta.number} — ${meta.theme}`} title={meta.heading} description={meta.description} />

      <div className="grid items-start gap-6 xl:grid-cols-[minmax(340px,420px)_1fr]">
        <Card className="xl:sticky xl:top-6">
          <CardHeader
            label="Girdi"
            actions={
              <Button variant="ghost" size="sm" onClick={onFillExample} icon={<WandSparkles size={13} />}>
                Örnek veri
              </Button>
            }
          />
          <form onSubmit={handleSubmit} className="flex flex-col gap-4 p-5">
            {form}
            <Button type="submit" size="lg" disabled={loading} icon={<Sparkles size={15} />} className="mt-1 w-full">
              {loading ? 'Hazırlanıyor…' : submitLabel}
            </Button>
          </form>
        </Card>

        <section aria-label="Çıktı" className="flex min-w-0 flex-col gap-4">
          {error && <ErrorNotice message={error} />}
          {loading ? (
            <LoadingOutput steps={loadingSteps} />
          ) : result ? (
            <>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <ResultBanner result={result} />
                </div>
                <Button variant="ghost" size="sm" onClick={onSubmit} icon={<RotateCcw size={13} />}>
                  Yeniden üret
                </Button>
              </div>
              {children}
            </>
          ) : (
            !error && <EmptyOutput title="Henüz çıktı yok" hint={emptyHint} />
          )}
        </section>
      </div>
    </div>
  )
}
