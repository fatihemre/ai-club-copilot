import type { HTMLAttributes, ReactNode } from 'react'

export function Card({ className = '', children, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div {...rest} className={`rounded-lg border border-edge bg-white shadow-card ${className}`}>
      {children}
    </div>
  )
}

/** Kart başlığı: mono etiket + sağda eylemler */
export function CardHeader({ label, icon, actions }: { label: ReactNode; icon?: ReactNode; actions?: ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-edge-soft px-5 py-3">
      <div className="kicker flex items-center gap-2 text-muted">
        {icon}
        {label}
      </div>
      {actions}
    </div>
  )
}
