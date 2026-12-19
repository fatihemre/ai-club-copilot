import { CircleAlert } from 'lucide-react'
import { useEffect, useState } from 'react'

/** Henüz çıktı yokken: çapraz çizgili yer tutucu + mono açıklama (İHÜ placeholder dili) */
export function EmptyOutput({ title, hint }: { title: string; hint: string }) {
  return (
    <div className="ph-stripe flex min-h-[360px] flex-col items-center justify-center rounded-lg border border-dashed border-edge-strong px-8 text-center">
      <div className="kicker mb-3 text-silver">Çıktı alanı</div>
      <p className="font-serif text-2xl font-medium text-ink">{title}</p>
      <p className="mt-2 max-w-sm text-sm text-muted">{hint}</p>
    </div>
  )
}

/** Yükleniyor: adım adım ilerleyen durum mesajları + iskelet kartlar */
export function LoadingOutput({ steps }: { steps: string[] }) {
  const [i, setI] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setI((v) => Math.min(v + 1, steps.length - 1)), 2200)
    return () => clearInterval(t)
  }, [steps.length])

  return (
    <div className="flex flex-col gap-4" role="status" aria-live="polite">
      <div className="flex items-center gap-3 rounded-md border border-bordo/15 bg-bordo-wash px-4 py-3">
        <span className="relative flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-bordo opacity-40" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-bordo" />
        </span>
        <span key={i} className="animate-fade-in text-[13.5px] font-medium text-bordo">
          {steps[i]}
        </span>
      </div>
      {[0, 1, 2].map((k) => (
        <div key={k} className="rounded-lg border border-edge bg-white p-5" style={{ opacity: 1 - k * 0.25 }}>
          <div className="mb-4 h-2.5 w-28 animate-pulse rounded-sm bg-stone" />
          <div className="mb-2 h-3 w-full animate-pulse rounded-sm bg-stone-soft" />
          <div className="mb-2 h-3 w-11/12 animate-pulse rounded-sm bg-stone-soft" />
          <div className="h-3 w-2/3 animate-pulse rounded-sm bg-stone-soft" />
        </div>
      ))}
    </div>
  )
}

export function ErrorNotice({ message }: { message: string }) {
  return (
    <div className="flex items-start gap-3 rounded-md border border-danger/20 bg-danger-wash px-4 py-3 text-sm text-danger">
      <CircleAlert size={16} className="mt-0.5 shrink-0" />
      {message}
    </div>
  )
}
