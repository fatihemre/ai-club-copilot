import type { ReactNode } from 'react'

/**
 * Sayfa başlığı — İHÜ düzeni: mono kicker → büyük serif başlık → kısa bordo vurgu çizgisi.
 * Başlıkta tek bir kelime <em> ile italik + bordo vurgulanabilir.
 */
export function PageHeader({
  kicker,
  title,
  description,
  actions,
}: {
  kicker: string
  title: ReactNode
  description?: ReactNode
  actions?: ReactNode
}) {
  return (
    <header className="mb-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        <div className="kicker mb-3 text-bordo">{kicker}</div>
        <h1 className="font-serif text-[34px] leading-[1.1] font-medium tracking-[-0.01em] text-ink md:text-[40px] [&_em]:text-bordo [&_em]:italic">
          {title}
        </h1>
        <div className="mt-4 h-0.5 w-10 bg-bordo" />
        {description && <p className="mt-4 text-[15px] leading-relaxed text-muted">{description}</p>}
      </div>
      {actions && <div className="flex shrink-0 flex-wrap gap-2">{actions}</div>}
    </header>
  )
}
