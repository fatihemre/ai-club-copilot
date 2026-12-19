/**
 * DASHBOARD — "Bugün kulübünüz için ne yapmak istersiniz?"
 */
import { ArrowRight, ArrowUpRight, Lightbulb, ShieldCheck, Workflow } from 'lucide-react'
import { Badge } from '../../components/ui/Badge'
import { Card, CardHeader } from '../../components/ui/Card'
import { club } from '../../data/club'
import { demoInputs } from '../../data/demo-inputs'
import { navigate } from '../../lib/router'
import { sendTo } from '../../services/handoff'
import { historyStore } from '../../services/history'
import type { ModuleId } from '../../shared/schemas'
import { metaById, moduleMetas } from '../meta'
import { isAvailable } from '../registry'

const EVENT_DATE = new Date('2027-01-15T13:00:00+03:00')

function greeting() {
  const h = new Date().getHours()
  if (h < 12) return 'Günaydın'
  if (h < 18) return 'İyi günler'
  return 'İyi akşamlar'
}

const scenarios: { module: ModuleId; title: string; detail: string }[] = [
  { module: 'meeting', title: 'Dünkü komite toplantısını görev listesine çevir', detail: 'Notlar → kararlar, sorumlular, son tarihler' },
  // @stage:communication
  { module: 'communication', title: 'Zirve için tüm kanallara duyuru hazırla', detail: 'Tek bilgi → 6 kanal içeriği' },
  // @stage:end
  { module: 'event', title: 'Hackathon fikrini uygulanabilir plana dönüştür', detail: 'Fikir → takvim, roller, riskler' },
  { module: 'sponsor', title: 'Teknopark sponsorlarına ilk e-postayı yaz', detail: 'Değer önerisi → e-posta ve paketler' },
]

const tips = [
  {
    icon: <Workflow size={18} strokeWidth={1.5} />,
    title: 'Süreci zincirleyin',
    text: 'Toplantı Asistanı bir etkinlik algılarsa, duyuru setini tek tıkla İletişim Asistanı\'na aktarır.',
  },
  {
    icon: <ShieldCheck size={18} strokeWidth={1.5} />,
    title: 'Son söz insanın',
    text: 'Her çıktı bir taslaktır. Tarih, isim ve iddiaları paylaşmadan önce mutlaka kontrol edin.',
  },
  {
    icon: <Lightbulb size={18} strokeWidth={1.5} />,
    title: 'Bağlam = kalite',
    text: 'Hedef kitle ve ton gibi bilgileri ne kadar net verirseniz çıktı o kadar size özel olur.',
  },
]

function timeAgo(iso: string) {
  const diff = (new Date(iso).getTime() - Date.now()) / 1000
  const rtf = new Intl.RelativeTimeFormat('tr', { numeric: 'auto' })
  if (Math.abs(diff) < 60) return 'az önce'
  if (Math.abs(diff) < 3600) return rtf.format(Math.round(diff / 60), 'minute')
  if (Math.abs(diff) < 86400) return rtf.format(Math.round(diff / 3600), 'hour')
  return rtf.format(Math.round(diff / 86400), 'day')
}

function openScenario(id: ModuleId) {
  sendTo(id, { input: demoInputs[id] as never })
  navigate(id)
}

export function Dashboard() {
  const history = historyStore.use()
  const daysLeft = Math.max(0, Math.ceil((EVENT_DATE.getTime() - Date.now()) / 86_400_000))

  const stats = [
    { value: club.memberCount, label: 'Aktif üye' },
    { value: club.activeVolunteers, label: 'Gönüllü' },
    { value: daysLeft, label: 'Zirveye kalan gün' },
    { value: history.length, label: 'Oluşturulan taslak' },
  ]

  return (
    <div className="flex flex-col gap-10">
      {/* Karşılama */}
      <section className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <div className="flex flex-col justify-end">
          <div className="kicker mb-4 text-bordo">
            {club.university} · {club.name}
          </div>
          <h1 className="font-serif text-[40px] leading-[1.05] font-medium tracking-[-0.015em] text-ink md:text-[54px]">
            {greeting()}, {club.president}.
            <br />
            Bugün kulübünüz için ne <em className="text-bordo italic">yapmak</em> istersiniz?
          </h1>
          <div className="mt-5 h-0.5 w-10 bg-bordo" />
          <p className="mt-5 max-w-xl text-[15.5px] leading-relaxed text-muted">
            Operasyonu yapay zekâ ile hafifletin, enerjinizi etkiye ayırın. Bir asistan seçin ya da hazır bir senaryoyla başlayın.
          </p>
        </div>

        <div className="relative overflow-hidden rounded-lg bg-bordo p-6 text-white">
          <img src="/brand/mark-white.svg" alt="" className="pointer-events-none absolute -right-10 -bottom-12 w-56 opacity-[0.08]" />
          <div className="kicker text-white/70">Yaklaşan etkinlik</div>
          <p className="mt-3 font-serif text-[24px] leading-tight font-medium">{club.flagshipEvent.name}</p>
          <p className="mt-3 text-[13.5px] text-white/80">{club.flagshipEvent.date}</p>
          <p className="text-[13.5px] text-white/80">{club.flagshipEvent.location}</p>
          <div className="mt-6 flex items-end justify-between border-t border-white/25 pt-4">
            <div>
              <div className="font-serif text-[44px] leading-none font-medium">{daysLeft}</div>
              <div className="kicker mt-1 text-white/70">gün kaldı</div>
            </div>
            {/* @stage:communication */}
            <button
              onClick={() => openScenario('communication')}
              className="flex cursor-pointer items-center gap-1.5 font-mono text-[11px] tracking-[0.12em] uppercase hover:underline"
            >
              Duyuru hazırla <ArrowRight size={13} />
            </button>
            {/* @stage:end */}
          </div>
        </div>
      </section>

      {/* Sayılar */}
      <section className="grid grid-cols-2 border-y border-edge md:grid-cols-4">
        {stats.map((s, i) => (
          <div key={s.label} className={`px-1 py-5 md:px-6 ${i > 0 ? 'md:border-l md:border-edge' : ''}`}>
            <div className="font-serif text-[36px] leading-none font-medium text-ink">{s.value}</div>
            <div className="kicker mt-2 text-muted">{s.label}</div>
          </div>
        ))}
      </section>

      {/* Modüller */}
      <section>
        <div className="mb-5 flex items-end justify-between">
          <div>
            <div className="kicker text-bordo">Altı tema · altı asistan</div>
            <h2 className="mt-2 font-serif text-[28px] font-medium text-ink">Asistanlar</h2>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {moduleMetas.map((m) => {
            const ready = isAvailable(m.id)
            return (
              <a
                key={m.id}
                href={`#/${m.id}`}
                className="group flex flex-col rounded-lg border border-edge bg-white p-6 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-bordo/40 hover:shadow-raised"
              >
                <div className="flex items-start justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-md bg-bordo-wash text-bordo">{m.icon(22)}</span>
                  <span className="font-mono text-[11px] text-silver">{m.number}</span>
                </div>
                <div className="kicker mt-5 text-muted">{m.theme}</div>
                <h3 className="mt-1.5 font-serif text-[23px] leading-tight font-medium text-ink">{m.nav}</h3>
                <p className="mt-2 flex-1 text-[14px] text-muted">{m.pitch}</p>
                <div className="mt-5 flex items-center justify-between border-t border-edge-soft pt-4">
                  {ready ? (
                    <span className="flex items-center gap-1.5 font-mono text-[11px] font-medium tracking-[0.12em] text-bordo uppercase">
                      Başla <ArrowRight size={13} className="transition-transform group-hover:translate-x-0.5" />
                    </span>
                  ) : (
                    <Badge>Yakında</Badge>
                  )}
                </div>
              </a>
            )
          })}
        </div>
      </section>

      {/* Senaryolar + Son oluşturulanlar */}
      <section className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader label="Örnek kullanım senaryoları" />
          <div className="divide-y divide-edge-soft">
            {scenarios.map((s) => (
              <button
                key={s.title}
                onClick={() => openScenario(s.module)}
                className="group flex w-full cursor-pointer items-center gap-4 px-5 py-4 text-left transition-colors hover:bg-stone-soft/60"
              >
                <span className="text-bordo">{metaById[s.module].icon(18)}</span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[14.5px] font-medium text-ink">{s.title}</span>
                  <span className="block text-[12.5px] text-muted">{s.detail}</span>
                </span>
                <ArrowUpRight size={16} className="text-silver transition-colors group-hover:text-bordo" />
              </button>
            ))}
          </div>
        </Card>

        <Card>
          <CardHeader
            label="Son oluşturulan çıktılar"
            actions={
              history.length > 0 && (
                <button onClick={() => historyStore.set([])} className="cursor-pointer font-mono text-[10.5px] tracking-[0.1em] text-muted uppercase hover:text-bordo">
                  Temizle
                </button>
              )
            }
          />
          {history.length === 0 ? (
            <div className="ph-stripe m-5 flex h-[196px] flex-col items-center justify-center rounded-md text-center">
              <p className="font-serif text-[19px] text-ink">Henüz bir çıktı oluşturmadınız.</p>
              <p className="mt-1 text-[13px] text-muted">Bir senaryo seçerek başlayın.</p>
            </div>
          ) : (
            <div className="divide-y divide-edge-soft">
              {history.slice(0, 5).map((h) => (
                <a key={h.id} href={`#/${h.moduleId}`} className="flex items-center gap-4 px-5 py-3.5 transition-colors hover:bg-stone-soft/60">
                  <span className="text-muted">{metaById[h.moduleId].icon(18)}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[14px] font-medium text-ink">{h.title}</span>
                    <span className="block text-[12px] text-muted">
                      {metaById[h.moduleId].nav} · {timeAgo(h.createdAt)}
                    </span>
                  </span>
                  <Badge tone={h.mode === 'live' ? 'ok' : 'warn'}>{h.mode === 'live' ? 'Canlı' : 'Demo'}</Badge>
                </a>
              ))}
            </div>
          )}
        </Card>
      </section>

      {/* Öneriler */}
      <section>
        <div className="kicker mb-4 text-bordo">Yapay zekâ ile çalışma önerileri</div>
        <div className="grid gap-4 md:grid-cols-3">
          {tips.map((t) => (
            <div key={t.title} className="rounded-lg border border-edge bg-stone-soft/60 p-5">
              <span className="text-bordo">{t.icon}</span>
              <h3 className="mt-3 font-serif text-[20px] font-medium text-ink">{t.title}</h3>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted">{t.text}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
