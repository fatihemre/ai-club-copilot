import { club } from '../../data/club'
import { moduleMetas } from '../../modules/meta'
import { isAvailable } from '../../modules/registry'
import { BrandIcon } from '../ui/Icon'
import { ModeIndicator } from './ModeIndicator'

function NavItem({ href, active, icon, label, soon }: { href: string; active: boolean; icon: React.ReactNode; label: string; soon?: boolean }) {
  return (
    <a
      href={href}
      aria-current={active ? 'page' : undefined}
      className={`flex items-center gap-3 rounded-md px-3 py-2.5 text-[14px] transition-colors ${
        active ? 'bg-bordo font-medium text-white' : 'text-shell-text/85 hover:bg-shell-hover hover:text-shell-text'
      }`}
    >
      <span className={active ? 'text-white' : 'text-shell-muted'}>{icon}</span>
      <span className="flex-1">{label}</span>
      {soon && <span className="font-mono text-[9.5px] tracking-[0.12em] text-shell-muted uppercase">Yakında</span>}
    </a>
  )
}

export function Sidebar({ route, onNavigate }: { route: string; onNavigate?: () => void }) {
  return (
    <nav className="flex h-full flex-col bg-shell px-4 py-6" onClick={onNavigate}>
      <div className="px-2">
        <img src="/brand/logo-white.svg" alt={club.university} className="w-[184px]" />
        <div className="mt-3 h-0.5 w-8 bg-bordo" />
        <div className="mt-5 font-serif text-[22px] leading-tight font-medium text-white">AI Club Copilot</div>
        <div className="kicker mt-1.5 text-shell-muted">{club.name}</div>
      </div>

      <div className="mt-8 flex flex-col gap-1">
        <NavItem href="#/dashboard" active={route === 'dashboard'} icon={<BrandIcon name="layout-dashboard" size={19} />} label="Dashboard" />
      </div>

      <div className="kicker mt-6 mb-2 px-3 text-shell-muted/80">Asistanlar</div>
      <div className="flex flex-col gap-1">
        {moduleMetas.map((m) => (
          <NavItem key={m.id} href={`#/${m.id}`} active={route === m.id} icon={m.icon(19)} label={m.nav} soon={!isAvailable(m.id)} />
        ))}
      </div>

      <div className="mt-auto flex flex-col gap-3 pt-6">
        <NavItem href="#/settings" active={route === 'settings'} icon={<BrandIcon name="settings" size={19} />} label="Ayarlar" />
        <ModeIndicator />
      </div>
    </nav>
  )
}
