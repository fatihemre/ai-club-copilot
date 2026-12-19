import { PageHeader } from '../components/ui/PageHeader'
import { Button } from '../components/ui/Button'
import { navigate } from '../lib/router'
import type { ModuleMeta } from './meta'

/** Henüz geliştirilmemiş modül sayfası (canlı kodlamada doldurulacak) */
export function ComingSoon({ meta }: { meta: ModuleMeta }) {
  return (
    <div>
      <PageHeader kicker={`${meta.number} — ${meta.theme}`} title={meta.heading} description={meta.description} />
      <div className="ph-stripe flex min-h-[380px] flex-col items-center justify-center rounded-lg border border-dashed border-edge-strong px-8 text-center">
        <div className="kicker mb-3 text-bordo">Geliştirme aşamasında</div>
        <p className="font-serif text-[28px] font-medium text-ink">Bu modül birazdan geliştirilecek.</p>
        <p className="mt-2 max-w-md text-sm text-muted">Yapay zekâ ile birlikte bu sayfayı sahnede kuracağız.</p>
        <Button variant="secondary" className="mt-6" onClick={() => navigate('dashboard')}>
          Dashboard'a dön
        </Button>
      </div>
    </div>
  )
}
