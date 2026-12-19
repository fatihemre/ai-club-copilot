/**
 * İHÜ kurumsal ikon seti (src/assets/icons, 24px · 1.5px kontur · currentColor).
 * Sette karşılığı olmayan ikonlar için lucide-react kullanılır.
 */
const icons = import.meta.glob('../../assets/icons/*.svg', { query: '?raw', import: 'default', eager: true }) as Record<
  string,
  string
>

const byName = Object.fromEntries(
  Object.entries(icons).map(([path, svg]) => [path.split('/').pop()!.replace('.svg', ''), svg]),
)

export type BrandIconName =
  | 'layout-dashboard' | 'file-text' | 'calendar' | 'handshake' | 'users' | 'chart-line' | 'settings'
  | 'bell' | 'shield' | 'star' | 'badge-check' | 'folder-kanban' | 'life-buoy' | 'graduation-cap' | 'file-signature'

export function BrandIcon({ name, size = 20, className = '' }: { name: BrandIconName; size?: number; className?: string }) {
  const svg = byName[name]
  if (!svg) return null
  return (
    <span
      aria-hidden
      className={`inline-flex shrink-0 [&>svg]:h-full [&>svg]:w-full ${className}`}
      style={{ width: size, height: size }}
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  )
}
