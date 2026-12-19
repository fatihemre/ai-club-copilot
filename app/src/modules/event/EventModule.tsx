/**
 * MODÜL 03 — Etkinlik Tasarım Asistanı
 */
import { useState } from 'react'
import { ModuleLayout } from '../../components/ai/ModuleLayout'
import { OutputCard } from '../../components/ai/OutputCard'
import { TextArea, TextField } from '../../components/ui/Field'
import { BulletList } from '../../components/ui/List'
import { DataTable, RiskList } from '../../components/ui/Table'
import { demoInputs } from '../../data/demo-inputs'
import { useHandoff } from '../../services/handoff'
import { useGenerate } from '../../services/useGenerate'
import type { ModuleInput, ModuleOutput } from '../../shared/schemas'
import { metaById } from '../meta'

type Input = ModuleInput<'event'>
type Output = ModuleOutput<'event'>

export function EventModule() {
  const [input, setInput] = useState<Input>({ idea: '', audience: '', participants: '', budget: '', date: '', duration: '' })
  const set = (patch: Partial<Input>) => setInput((p) => ({ ...p, ...patch }))
  const { result, loading, error, run } = useGenerate('event', () => 'Etkinlik planı')
  useHandoff('event', (h) => setInput((p) => ({ ...p, ...h.input })))

  return (
    <ModuleLayout
      meta={metaById.event}
      submitLabel="Etkinlik planı oluştur"
      onSubmit={() => run(input)}
      onFillExample={() => setInput(demoInputs.event)}
      loading={loading}
      error={error}
      result={result}
      emptyHint="Bir etkinlik fikri yazın; konsept, takvim, roller, riskler ve gün akışı burada oluşacak."
      loadingSteps={['Fikir değerlendiriliyor…', 'Hedefler belirleniyor…', 'Hazırlık takvimi çıkarılıyor…', 'Riskler ve gün akışı hazırlanıyor…']}
      form={
        <>
          <TextArea label="Etkinlik fikri" required rows={4} value={input.idea} onChange={(e) => set({ idea: e.target.value })} />
          <TextField label="Hedef kitle" value={input.audience} onChange={(e) => set({ audience: e.target.value })} />
          <div className="grid grid-cols-2 gap-4">
            <TextField label="Tahmini katılımcı" value={input.participants} onChange={(e) => set({ participants: e.target.value })} />
            <TextField label="Bütçe" value={input.budget} onChange={(e) => set({ budget: e.target.value })} placeholder="25.000 TL" />
            <TextField label="Tarih" value={input.date} onChange={(e) => set({ date: e.target.value })} />
            <TextField label="Süre" value={input.duration} onChange={(e) => set({ duration: e.target.value })} />
          </div>
        </>
      }
    >
      {result && <EventResult output={result.output} />}
    </ModuleLayout>
  )
}

function EventResult({ output }: { output: Output }) {
  return (
    <>
      <div className="animate-fade-in rounded-lg bg-bordo p-7 text-white">
        <div className="kicker mb-3 text-white/70">Etkinlik konsepti</div>
        <h2 className="font-serif text-[30px] leading-tight font-medium">{output.concept.title}</h2>
        <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-white/85">{output.concept.summary}</p>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <OutputCard label="Amaç ve hedefler" copyText={output.goals.join('\n')}>
          <BulletList items={output.goals} numbered />
        </OutputCard>
        <OutputCard label="Gerekli kaynaklar" copyText={output.resources.join('\n')}>
          <BulletList items={output.resources} />
        </OutputCard>
      </div>

      <OutputCard label="Hazırlık takvimi" copyText={output.timeline.map((t) => `${t.when}: ${t.task}`).join('\n')}>
        <ol className="relative ml-2 border-l border-edge-strong">
          {output.timeline.map((t, i) => (
            <li key={i} className="relative pb-4 pl-6 last:pb-0">
              <span className="absolute top-1.5 -left-[5px] h-2.5 w-2.5 rounded-full border-2 border-white bg-bordo" />
              <div className="kicker text-bordo">{t.when}</div>
              <p className="mt-1 text-[14.5px] text-ink">{t.task}</p>
            </li>
          ))}
        </ol>
      </OutputCard>

      <div className="grid gap-4 lg:grid-cols-2">
        <OutputCard label="Görev dağılımı">
          <DataTable head={['Rol', 'Sorumluluklar']} rows={output.roles.map((r) => [<strong className="font-medium">{r.role}</strong>, r.responsibilities])} />
        </OutputCard>
        <OutputCard label="Etkinlik günü akışı" copyText={output.runOfShow.map((r) => `${r.time} ${r.activity}`).join('\n')}>
          <DataTable head={['Saat', 'Akış']} rows={output.runOfShow.map((r) => [<span className="font-mono text-[13px]">{r.time}</span>, r.activity])} />
        </OutputCard>
      </div>

      <OutputCard label="Risk analizi">
        <RiskList risks={output.risks} />
      </OutputCard>

      <OutputCard label="Başarı göstergeleri">
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {output.kpis.map((k, i) => (
            <div key={i} className="rounded-md border border-edge-soft bg-stone-soft/50 p-4">
              <div className="font-serif text-[26px] leading-none font-medium text-bordo">{k.target}</div>
              <p className="mt-2 text-[13px] text-muted">{k.metric}</p>
            </div>
          ))}
        </div>
      </OutputCard>
    </>
  )
}
