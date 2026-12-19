/**
 * MODÜL 05 — Gönüllü ve Ekip Yönetimi Asistanı
 */
import { CircleAlert } from 'lucide-react'
import { useState } from 'react'
import { ModuleLayout } from '../../components/ai/ModuleLayout'
import { OutputCard } from '../../components/ai/OutputCard'
import { TextArea } from '../../components/ui/Field'
import { BulletList } from '../../components/ui/List'
import { DataTable } from '../../components/ui/Table'
import { demoInputs } from '../../data/demo-inputs'
import { useHandoff } from '../../services/handoff'
import { useGenerate } from '../../services/useGenerate'
import type { ModuleInput, ModuleOutput } from '../../shared/schemas'
import { metaById } from '../meta'

type Input = ModuleInput<'team'>
type Output = ModuleOutput<'team'>

export function TeamModule() {
  const [input, setInput] = useState<Input>({ members: '', tasks: '' })
  const { result, loading, error, run } = useGenerate('team', () => 'Görev dağılımı ve RACI')
  useHandoff('team', (h) => setInput((p) => ({ ...p, ...h.input })))

  return (
    <ModuleLayout
      meta={metaById.team}
      submitLabel="Görev dağılımı öner"
      onSubmit={() => run(input)}
      onFillExample={() => setInput(demoInputs.team)}
      loading={loading}
      error={error}
      result={result}
      emptyHint="Ekip üyelerini (beceri ve müsaitlikleriyle) ve görevleri yazın."
      loadingSteps={['Beceriler ve müsaitlikler okunuyor…', 'Görevler eşleştiriliyor…', 'Sorumluluk matrisi kuruluyor…', 'İletişim planı hazırlanıyor…']}
      form={
        <>
          <TextArea
            label="Ekip üyeleri"
            required
            rows={7}
            value={input.members}
            onChange={(e) => setInput((p) => ({ ...p, members: e.target.value }))}
            hint="Her satıra: isim — beceriler — müsaitlik. Gerçek kişisel veri girmeyin."
          />
          <TextArea label="Görevler" required rows={6} value={input.tasks} onChange={(e) => setInput((p) => ({ ...p, tasks: e.target.value }))} hint="Her satıra bir görev." />
        </>
      }
    >
      {result && <TeamResult output={result.output} />}
    </ModuleLayout>
  )
}

function TeamResult({ output }: { output: Output }) {
  return (
    <>
      <OutputCard label="Yetkinlik–görev eşleştirmesi" copyText={output.assignments.map((a) => `${a.task}: ${a.assignee} (${a.reason})`).join('\n')}>
        <DataTable
          head={['Görev', 'Öneri', 'Gerekçe']}
          rows={output.assignments.map((a) => [a.task, <strong className="font-medium whitespace-nowrap text-ink">{a.assignee}</strong>, <span className="text-muted">{a.reason}</span>])}
        />
      </OutputCard>

      <OutputCard label="Sorumluluk matrisi (RACI)">
        <DataTable
          head={['Görev', 'R · Sorumlu', 'A · Hesap veren', 'C · Danışılan', 'I · Bilgilendirilen']}
          rows={output.raci.map((r) => [r.task, r.responsible, r.accountable, r.consulted, r.informed])}
        />
      </OutputCard>

      <div className="grid gap-4 lg:grid-cols-2">
        <OutputCard label="Gönüllü iletişim planı">
          <DataTable head={['Ne zaman', 'Kanal', 'Mesaj']} rows={output.communicationPlan.map((c) => [c.when, c.channel, c.message])} />
        </OutputCard>
        <OutputCard label="Motivasyon ve bağlılık" copyText={output.engagementTips.join('\n')}>
          <BulletList items={output.engagementTips} />
        </OutputCard>
      </div>

      <div className="flex items-start gap-3 rounded-md border border-edge bg-stone-soft px-4 py-3 text-[13px] text-muted">
        <CircleAlert size={15} className="mt-0.5 shrink-0 text-bordo" />
        {output.caution}
      </div>
    </>
  )
}
