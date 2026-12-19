import type { ReactNode } from 'react'

export type BadgeTone = 'neutral' | 'bordo' | 'ok' | 'warn' | 'info' | 'danger'

const tones: Record<BadgeTone, string> = {
  neutral: 'bg-stone-soft text-muted border-edge',
  bordo: 'bg-bordo-wash text-bordo border-bordo/20',
  ok: 'bg-ok-wash text-ok border-ok/20',
  warn: 'bg-warn-wash text-warn border-warn/25',
  info: 'bg-info-wash text-info border-info/20',
  danger: 'bg-danger-wash text-danger border-danger/20',
}

export function Badge({ tone = 'neutral', children, className = '' }: { tone?: BadgeTone; children: ReactNode; className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-sm border px-2 py-1 font-mono text-[10.5px] leading-none font-medium tracking-[0.08em] whitespace-nowrap uppercase ${tones[tone]} ${className}`}
    >
      {children}
    </span>
  )
}
