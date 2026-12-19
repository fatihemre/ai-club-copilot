/**
 * AYARLAR — çalışma modu, demo modu anahtarı, güvenlik ve etik ilkeleri
 */
import { KeyRound, ShieldCheck } from 'lucide-react'
import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { Card, CardHeader } from '../../components/ui/Card'
import { BulletList } from '../../components/ui/List'
import { PageHeader } from '../../components/ui/PageHeader'
import { historyStore } from '../../services/history'
import { settingsStore } from '../../services/settings'
import { useHealth } from '../../services/useHealth'

const principles = [
  'Gerçek kişisel veri (telefon, adres, kimlik no, sağlık bilgisi) yapay zekâya yüklenmez.',
  'Gönüllü ve üye verileri yalnızca gerektiği kadar ve izinle kullanılır.',
  'API anahtarı yalnızca sunucuda tutulur; tarayıcıya ve git deposuna girmez.',
  'Her çıktı bir taslaktır; tarih, isim, sayı ve iddialar bir insan tarafından doğrulanır.',
  'Yapay zekâ bilmediğini uydurabilir (halüsinasyon); ölçülmeyen sonuçlar "tahmin" olarak işaretlenir.',
  'Üretilen metin ve görsellerin telif ve içerik sorumluluğu yayınlayan kulübe aittir.',
]

export function Settings() {
  const health = useHealth()
  const settings = settingsStore.use()
  const history = historyStore.use()

  return (
    <div>
      <PageHeader
        kicker="Ayarlar"
        title={
          <>
            Çalışma modu ve <em>güven</em>
          </>
        }
        description="Uygulamanın yapay zekâya nasıl bağlandığını görün, gerekirse demo moduna geçin."
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader label="Bağlantı durumu" icon={<KeyRound size={14} />} />
          <div className="flex flex-col gap-4 p-5 text-[14px]">
            <Row label="API sunucusu">
              {health == null ? '…' : health.mode === 'offline' ? <Badge tone="danger">Kapalı</Badge> : <Badge tone="ok">Çalışıyor</Badge>}
            </Row>
            <Row label="Claude API">
              {health && health.mode !== 'offline' ? (
                health.mode === 'live' ? <Badge tone="ok">Anahtar tanımlı</Badge> : <Badge tone="warn">Anahtar yok · demo</Badge>
              ) : (
                '—'
              )}
            </Row>
            <Row label="Model">
              <span className="font-mono text-[13px]">{health && health.mode !== 'offline' ? `${health.model} · ${health.effort}` : '—'}</span>
            </Row>
            <p className="text-[13px] text-muted">
              Anahtar, sunucudaki <code className="font-mono text-[12px]">app/.env</code> dosyasında tutulur ve tarayıcıya hiçbir zaman gönderilmez.
            </p>
          </div>
        </Card>

        <Card>
          <CardHeader label="Demo modu" />
          <div className="flex flex-col gap-4 p-5">
            <label className="flex cursor-pointer items-start gap-3">
              <input
                type="checkbox"
                checked={settings.forceDemo}
                onChange={(e) => settingsStore.set({ ...settings, forceDemo: e.target.checked })}
                className="mt-1 h-4 w-4 cursor-pointer accent-bordo"
              />
              <span>
                <span className="block font-medium text-ink">Demo modunu zorla</span>
                <span className="block text-[13px] text-muted">
                  Anahtar olsa bile önceden hazırlanmış örnek çıktıları kullan (ör. internet bağlantısı yokken). Ekranda her zaman "Demo Modu" yazar.
                </span>
              </span>
            </label>
            <div className="flex items-center justify-between border-t border-edge-soft pt-4">
              <span className="text-[13.5px] text-muted">Kayıtlı çıktı geçmişi: {history.length}</span>
              <Button variant="secondary" size="sm" disabled={!history.length} onClick={() => historyStore.set([])}>
                Geçmişi temizle
              </Button>
            </div>
          </div>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader label="Güvenlik ve etik ilkeleri" icon={<ShieldCheck size={14} />} />
          <div className="p-5">
            <BulletList items={principles} numbered />
          </div>
        </Card>
      </div>
    </div>
  )
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-edge-soft pb-3">
      <span className="text-muted">{label}</span>
      {children}
    </div>
  )
}
