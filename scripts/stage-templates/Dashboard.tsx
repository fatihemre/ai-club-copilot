/**
 * DASHBOARD — henüz yapılmadı.
 * Canlı kodlamada Claude Code bu sayfayı sıfırdan tasarlayacak.
 */
import { club } from '../../data/club'

export function Dashboard() {
  return (
    <div className="ph-stripe flex min-h-[70vh] flex-col items-center justify-center rounded-lg border border-dashed border-edge-strong text-center">
      <div className="kicker mb-3 text-bordo">{club.university} · {club.name}</div>
      <h1 className="font-serif text-[40px] font-medium text-ink">Dashboard yapım aşamasında</h1>
      <p className="mt-2 text-muted">Bu ekranı birazdan yapay zekâ ile birlikte kuracağız.</p>
    </div>
  )
}
