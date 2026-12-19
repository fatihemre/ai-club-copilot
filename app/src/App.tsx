import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Sidebar } from './components/shell/Sidebar'
import { useRoute } from './lib/router'
import { ComingSoon } from './modules/ComingSoon'
import { Dashboard } from './modules/dashboard/Dashboard'
import { metaById } from './modules/meta'
import { moduleComponents } from './modules/registry'
import { Settings } from './modules/settings/Settings'
import type { ModuleId } from './shared/schemas'

function Page({ route }: { route: string }) {
  if (route === 'settings') return <Settings />
  const meta = metaById[route as ModuleId]
  if (!meta) return <Dashboard />
  const Component = moduleComponents[meta.id]
  return Component ? <Component /> : <ComingSoon meta={meta} />
}

export default function App() {
  const route = useRoute()
  const [menuOpen, setMenuOpen] = useState(false)
  useEffect(() => window.scrollTo({ top: 0 }), [route])

  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[272px_1fr]">
      {/* Masaüstü sidebar */}
      <aside className="sticky top-0 hidden h-screen overflow-y-auto lg:block">
        <Sidebar route={route} />
      </aside>

      {/* Mobil üst bar + açılır menü */}
      <header className="sticky top-0 z-30 flex items-center justify-between bg-shell px-4 py-3 lg:hidden">
        <img src="/brand/logo-white.svg" alt="İbn Haldun Üniversitesi" className="w-[140px]" />
        <button onClick={() => setMenuOpen(true)} className="cursor-pointer p-1 text-white" aria-label="Menüyü aç">
          <Menu size={22} />
        </button>
      </header>
      {menuOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 bg-ink/50" onClick={() => setMenuOpen(false)} />
          <div className="absolute inset-y-0 left-0 w-[290px] overflow-y-auto">
            <button onClick={() => setMenuOpen(false)} className="absolute top-4 right-3 z-10 cursor-pointer p-1 text-white" aria-label="Menüyü kapat">
              <X size={20} />
            </button>
            <Sidebar route={route} onNavigate={() => setMenuOpen(false)} />
          </div>
        </div>
      )}

      <main key={route} className="animate-fade-in mx-auto w-full max-w-[1320px] px-5 py-8 md:px-10 md:py-12">
        <Page route={route} />
      </main>
    </div>
  )
}
