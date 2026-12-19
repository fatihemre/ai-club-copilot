/**
 * MODÜL 01 — Toplantı Asistanı (REFERANS MODÜL)
 *
 * Yeni modüller bu dosyanın kalıbını izler:
 *   1. Form durumu (useState) + örnek veriyle doldurma (demoInputs)
 *   2. useGenerate(moduleId) ile AI çağrısı
 *   3. ModuleLayout: solda form, sağda çıktı kartları (OutputCard)
 */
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

    </>
  )
}

