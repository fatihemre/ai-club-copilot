/**
 * MODÜL 01 — Toplantı Asistanı (REFERANS MODÜL)
 *
 * Yeni modüller bu dosyanın kalıbını izler:
 *   1. Form durumu (useState) + örnek veriyle doldurma (demoInputs)
 *   2. useGenerate(moduleId) ile AI çağrısı
 *   3. ModuleLayout: solda form, sağda çıktı kartları (OutputCard)
 */
// @stage:chain
import { ArrowRight, Megaphone } from 'lucide-react'
import { Button } from '../../components/ui/Button'
import { navigate } from '../../lib/router'
import { sendTo } from '../../services/handoff'
import { isAvailable } from '../registry'
// @stage:end
import { useState } from 'react'
import { OutputCard } from '../../components/ai/OutputCard'
import { ModuleLayout } from '../../components/ai/ModuleLayout'
import { Badge, type BadgeTone } from '../../components/ui/Badge'
import { BulletList } from '../../components/ui/List'
import { TextArea } from '../../components/ui/Field'
import { DataTable, RiskList } from '../../components/ui/Table'
import { demoInputs } from '../../data/demo-inputs'
import { useHandoff } from '../../services/handoff'
import { useGenerate } from '../../services/useGenerate'
import type { ModuleInput, ModuleOutput } from '../../shared/schemas'
import { metaById } from '../meta'

type Input = ModuleInput<'meeting'>
type Output = ModuleOutput<'meeting'>

const statusTone: Record<Output['tasks'][number]['status'], BadgeTone> = {
  Bekliyor: 'warn',
  'Devam ediyor': 'info',
  Tamamlandı: 'ok',
}

export function MeetingModule() {
  const [input, setInput] = useState<Input>({ notes: '' })
  const { result, loading, error, run } = useGenerate('meeting', () => 'Toplantı özeti ve görev listesi')
  useHandoff('meeting', (h) => setInput((p) => ({ ...p, ...h.input })))

  return (
    <ModuleLayout
      meta={metaById.meeting}
      submitLabel="Notları çözümle"
      onSubmit={() => run(input)}
      onFillExample={() => setInput(demoInputs.meeting)}
      loading={loading}
      error={error}
      result={result}
      emptyHint="Toplantı notlarınızı soldaki alana yapıştırın ya da örnek veriyi kullanın."
      loadingSteps={['Notlar okunuyor…', 'Kararlar ayıklanıyor…', 'Görevler ve sorumlular eşleştiriliyor…', 'Riskler değerlendiriliyor…']}
      form={
        <TextArea
          label="Toplantı notları"
          required
          rows={12}
          value={input.notes}
          onChange={(e) => setInput({ notes: e.target.value })}
          placeholder="Ör. Etkinlik komitesi 15 Ocak'ta... Ayşe sponsorlarla görüşecek..."
          hint="Kişisel veri (telefon, kimlik no vb.) paylaşmayın."
        />
      }
    >
      {result && <MeetingResult output={result.output} />}
    </ModuleLayout>
  )
}

function MeetingResult({ output }: { output: Output }) {
  const tasksText = output.tasks.map((t) => `- ${t.task} — ${t.owner} — ${t.deadline}`).join('\n')

  return (
    <>
      <OutputCard label="Toplantı özeti" copyText={output.summary}>
        <p className="font-serif text-[19px] leading-snug text-ink">{output.summary}</p>
      </OutputCard>

      <OutputCard label={`Görevler · ${output.tasks.length}`} copyText={tasksText}>
        <DataTable
          head={['Görev', 'Sorumlu', 'Son tarih', 'Durum']}
          rows={output.tasks.map((t) => [
            t.task,
            <strong className="font-medium whitespace-nowrap text-ink">{t.owner}</strong>,
            <span className="whitespace-nowrap text-muted">{t.deadline}</span>,
            <Badge tone={statusTone[t.status]}>{t.status}</Badge>,
          ])}
        />
      </OutputCard>

      <div className="grid gap-4 lg:grid-cols-2">
        <OutputCard label="Alınan kararlar" copyText={output.decisions.join('\n')}>
          <BulletList items={output.decisions} numbered />
        </OutputCard>
        <OutputCard label="Sonraki toplantı gündemi" copyText={output.nextMeetingAgenda.join('\n')}>
          <BulletList items={output.nextMeetingAgenda} numbered />
        </OutputCard>
      </div>

      <OutputCard label="Riskler ve önlemler">
        <RiskList risks={output.risks} />
      </OutputCard>

      {/* @stage:chain */}
      {output.eventBrief.hasEvent && isAvailable('communication') && <ChainToCommunication brief={output.eventBrief} />}
      {/* @stage:end */}
    </>
  )
}

// @stage:chain
/** İş akışı zinciri: toplantıdaki etkinlikten tek tıkla duyuru seti */
function ChainToCommunication({ brief }: { brief: Output['eventBrief'] }) {
  function go() {
    sendTo('communication', {
      from: 'Toplantı Asistanı',
      autoRun: true,
      input: {
        eventName: brief.name,
        description: brief.description,
        date: brief.date,
        location: brief.location,
        audience: brief.audience,
        tone: 'Heyecanlı',
      },
    })
    navigate('communication')
  }

  return (
    <div className="animate-fade-in flex flex-col items-start gap-4 rounded-lg bg-antrasit p-6 text-white md:flex-row md:items-center md:justify-between">
      <div>
        <div className="kicker mb-2 text-shell-muted">Sonraki adım · iş akışı</div>
        <p className="font-serif text-[22px] leading-snug">
          Bu toplantıda <em className="text-[#e06b87]">“{brief.name}”</em> planlandı.
        </p>
        <p className="mt-1 text-sm text-shell-text/80">Etkinlik bilgisini İletişim Asistanı'na aktarıp tüm duyuruları tek tıkla hazırlayın.</p>
      </div>
      <Button onClick={go} size="lg" icon={<Megaphone size={15} />} className="shrink-0">
        Duyuru setini oluştur <ArrowRight size={14} />
      </Button>
    </div>
  )
}
// @stage:end
