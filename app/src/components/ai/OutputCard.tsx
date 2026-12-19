import type { ReactNode } from 'react'
import { Card, CardHeader } from '../ui/Card'
import { CopyButton } from '../ui/CopyButton'

/** Tek bir AI çıktısı için kart; copyText verilirse kopyala butonu çıkar. */
export function OutputCard({
  label,
  icon,
  copyText,
  actions,
  className = '',
  children,
}: {
  label: ReactNode
  icon?: ReactNode
  copyText?: string
  actions?: ReactNode
  className?: string
  children: ReactNode
}) {
  return (
    <Card className={`animate-fade-in overflow-hidden ${className}`}>
      <CardHeader
        label={label}
        icon={icon}
        actions={
          (copyText || actions) && (
            <div className="flex items-center gap-1">
              {actions}
              {copyText && <CopyButton text={copyText} />}
            </div>
          )
        }
      />
      <div className="px-5 py-4">{children}</div>
    </Card>
  )
}

/** Çok satırlı metni olduğu gibi (satır sonlarını koruyarak) gösterir */
export function PlainText({ children }: { children: string }) {
  return <p className="text-[14.5px] leading-relaxed whitespace-pre-wrap text-antrasit">{children}</p>
}
