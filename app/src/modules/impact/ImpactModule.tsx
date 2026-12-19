/**
 * MODÜL 06 — Sosyal Etki ve Raporlama Asistanı
 * Ölçülmeyen göstergeler "Tahmin" / "Ölçülmedi" olarak açıkça işaretlenir.
 */
import { useState } from 'react'
import { ModuleLayout } from '../../components/ai/ModuleLayout'
import { OutputCard } from '../../components/ai/OutputCard'
import { Badge, type BadgeTone } from '../../components/ui/Badge'
import { TextArea, TextField } from '../../components/ui/Field'
import { BulletList } from '../../components/ui/List'
import { DataTable } from '../../components/ui/Table'
import { demoInputs } from '../../data/demo-inputs'
import { useHandoff } from '../../services/handoff'
import { useGenerate } from '../../services/useGenerate'
import type { ModuleInput, ModuleOutput } from '../../shared/schemas'
import { metaById } from '../meta'

type Input = ModuleInput<'impact'>
type Output = ModuleOutput<'impact'>

const tone: Record<Output['indicators'][number]['status'], BadgeTone> = { Ölçüldü: 'ok', Tahmin: 'warn', Ölçülmedi: 'neutral' }

export function ImpactModule() {
  const [input, setInput] = useState<Input>({ event: '', participants: '', feedback: '', outcomes: '' })
  const set = (patch: Partial<Input>) => setInput((p) => ({ ...p, ...patch }))
  const { result, loading, error, run } = useGenerate('impact', () => 'Etki değerlendirme raporu')
  useHandoff('impact', (h) => setInput((p) => ({ ...p, ...h.input })))

  return (
    <ModuleLayout
      meta={metaById.impact}
      submitLabel="Etki raporu oluştur"
      onSubmit={() => run(input)}
      onFillExample={() => setInput(demoInputs.impact)}
      loading={loading}
      error={error}
      result={result}
      emptyHint="Etkinlik verilerini ve geri bildirimleri girin; değerlendirme raporu burada oluşacak."
      loadingSteps={['Katılım verileri hesaplanıyor…', 'Geri bildirimler analiz ediliyor…', 'Göstergeler sınıflandırılıyor…', 'Etki özeti yazılıyor…']}
      form={
        <>
          <TextField label="Etkinlik" required value={input.event} onChange={(e) => set({ event: e.target.value })} />
          <TextField label="Katılım bilgileri" value={input.participants} onChange={(e) => set({ participants: e.target.value })} placeholder="Kayıt, katılım, konuşmacı sayısı…" />
          <TextArea label="Geri bildirimler" rows={6} value={input.feedback} onChange={(e) => set({ feedback: e.target.value })} hint="Anket sonuçları ve yorumlar (anonim)." />
          <TextArea label="Elde edilen sonuçlar" rows={3} value={input.outcomes} onChange={(e) => set({ outcomes: e.target.value })} />
        </>
      }
    >
      {result && <ImpactResult output={result.output} />}
    </ModuleLayout>
  )
}

function ImpactResult({ output }: { output: Output }) {
  return (
    <>
      <OutputCard label="Etkinlik değerlendirme raporu" copyText={output.reportSummary}>
        <p className="font-serif text-[19px] leading-snug text-ink">{output.reportSummary}</p>
      </OutputCard>

      <OutputCard label="Başarı göstergeleri">
        <DataTable
          head={['Gösterge', 'Değer', 'Durum']}
          rows={output.indicators.map((i) => [i.indicator, <span className="font-medium text-ink">{i.value}</span>, <Badge tone={tone[i.status]}>{i.status}</Badge>])}
        />
      </OutputCard>

      <div className="grid gap-4 lg:grid-cols-2">
        <OutputCard label="Öne çıkan bulgular" copyText={output.highlights.join('\n')}>
          <BulletList items={output.highlights} />
        </OutputCard>
        <OutputCard label="İyileştirme önerileri" copyText={output.improvements.join('\n')}>
          <BulletList items={output.improvements} numbered />
        </OutputCard>
      </div>

      <div className="animate-fade-in rounded-lg bg-antrasit p-7 text-white">
        <div className="kicker mb-3 text-shell-muted">Sosyal etki özeti</div>
        <p className="font-serif text-[21px] leading-snug">{output.impactSummary}</p>
      </div>
    </>
  )
}
