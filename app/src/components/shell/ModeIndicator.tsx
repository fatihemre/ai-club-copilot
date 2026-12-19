import { useHealth } from '../../services/useHealth'
import { settingsStore } from '../../services/settings'

/** Sidebar altında: uygulamanın şu an hangi modda çalıştığı (dürüst gösterge) */
export function ModeIndicator() {
  const health = useHealth()
  const { forceDemo } = settingsStore.use()

  let dot = 'bg-shell-muted'
  let label = 'Kontrol ediliyor…'
  let detail = ''
  if (health?.mode === 'offline') {
    dot = 'bg-[#eb7a4e]'
    label = 'API sunucusu kapalı'
    detail = 'Örnek çıktılar kullanılır'
  } else if (health && (forceDemo || health.mode === 'demo')) {
    dot = 'bg-[#d9a441]'
    label = 'Demo Modu'
    detail = forceDemo ? 'Ayarlardan açıldı' : 'API anahtarı yok'
  } else if (health?.mode === 'live') {
    dot = 'bg-[#4fbf8b]'
    label = 'Canlı · Claude API'
    detail = health.model
  }

  return (
    <a href="#/settings" className="flex items-center gap-3 rounded-md border border-shell-edge px-3 py-2.5 transition-colors hover:bg-shell-hover">
      <span className={`h-2 w-2 shrink-0 rounded-full ${dot}`} />
      <span className="min-w-0">
        <span className="block text-[12.5px] font-medium text-shell-text">{label}</span>
        {detail && <span className="block truncate font-mono text-[10.5px] text-shell-muted">{detail}</span>}
      </span>
    </a>
  )
}
