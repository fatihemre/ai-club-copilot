/**
 * MODÜL 04 — Sponsorluk ve Paydaş Asistanı
 */
import { CircleAlert } from 'lucide-react'
import { useState } from 'react'
import { ModuleLayout } from '../../components/ai/ModuleLayout'
import { OutputCard, PlainText } from '../../components/ai/OutputCard'
import { TextArea, TextField } from '../../components/ui/Field'
import { BulletList } from '../../components/ui/List'
import { demoInputs } from '../../data/demo-inputs'
import { useHandoff } from '../../services/handoff'
import { useGenerate } from '../../services/useGenerate'
import type { ModuleInput, ModuleOutput } from '../../shared/schemas'
import { metaById } from '../meta'

type Input = ModuleInput<'sponsor'>
type Output = ModuleOutput<'sponsor'>

export function SponsorModule() {
  const [input, setInput] = useState<Input>({ event: '', sponsorCategory: '', goal: '', audience: '', benefits: '' })
  const set = (patch: Partial<Input>) => setInput((p) => ({ ...p, ...patch }))
  const { result, loading, error, run } = useGenerate('sponsor', () => 'Sponsorluk dosyası taslağı')
  useHandoff('sponsor', (h) => setInput((p) => ({ ...p, ...h.input })))

  return (
    <ModuleLayout
      meta={metaById.sponsor}
      submitLabel="Sponsorluk dosyası hazırla"
      onSubmit={() => run(input)}
      onFillExample={() => setInput(demoInputs.sponsor)}
      loading={loading}
      error={error}
      result={result}
      emptyHint="Etkinliği ve sponsora sunabileceklerinizi yazın; değer önerisi, e-postalar ve paketler burada oluşacak."
      loadingSteps={['Değer önerisi kuruluyor…', 'İlk temas e-postası yazılıyor…', 'Sponsorluk paketleri tasarlanıyor…', 'Takip e-postası hazırlanıyor…']}
      form={
        <>
          <TextArea label="Etkinlik" required rows={3} value={input.event} onChange={(e) => set({ event: e.target.value })} />
          <TextField label="Potansiyel sponsor kategorisi" value={input.sponsorCategory} onChange={(e) => set({ sponsorCategory: e.target.value })} />
          <TextField label="İş birliği amacı" value={input.goal} onChange={(e) => set({ goal: e.target.value })} />
          <TextField label="Hedef kitle" value={input.audience} onChange={(e) => set({ audience: e.target.value })} />
          <TextArea label="Sponsora sunulacak faydalar" rows={3} value={input.benefits} onChange={(e) => set({ benefits: e.target.value })} />
        </>
      }
    >
      {result && <SponsorResult output={result.output} />}
    </ModuleLayout>
  )
}

function SponsorResult({ output }: { output: Output }) {
  const mail = (m: Output['outreachEmail']) => `Konu: ${m.subject}\n\n${m.body}`
  return (
    <>
      <div className="flex items-start gap-3 rounded-md border border-warn/25 bg-warn-wash px-4 py-3 text-[13.5px] text-warn">
        <CircleAlert size={16} className="mt-0.5 shrink-0" />
        {output.caution}
      </div>

      <OutputCard label="Sponsorluk değer önerisi" copyText={output.valueProposition}>
        <p className="font-serif text-[20px] leading-snug text-ink">{output.valueProposition}</p>
      </OutputCard>

      <div className="grid gap-4 md:grid-cols-3">
        {output.packages.map((p, i) => (
          <div key={i} className={`animate-fade-in flex flex-col rounded-lg border p-5 ${i === 0 ? 'border-bordo bg-bordo text-white' : 'border-edge bg-white shadow-card'}`}>
            <div className={`kicker mb-2 ${i === 0 ? 'text-white/70' : 'text-bordo'}`}>Paket {String(i + 1).padStart(2, '0')}</div>
            <h3 className="font-serif text-[22px] font-medium">{p.name}</h3>
            <ul className={`mt-3 flex flex-1 flex-col gap-1.5 text-[13.5px] ${i === 0 ? 'text-white/90' : 'text-antrasit'}`}>
              {p.offer.map((o, j) => (
                <li key={j}>— {o}</li>
              ))}
            </ul>
            <p className={`mt-4 border-t pt-3 text-[12.5px] ${i === 0 ? 'border-white/25 text-white/80' : 'border-edge-soft text-muted'}`}>
              <span className="kicker mr-1">Talep</span> {p.ask}
            </p>
          </div>
        ))}
      </div>

      <OutputCard label="İş birliği e-postası" copyText={mail(output.outreachEmail)}>
        <p className="mb-3 border-b border-edge-soft pb-3 font-medium text-ink">{output.outreachEmail.subject}</p>
        <PlainText>{output.outreachEmail.body}</PlainText>
      </OutputCard>

      <div className="grid gap-4 lg:grid-cols-2">
        <OutputCard label="Paydaş görüşme gündemi" copyText={output.meetingAgenda.join('\n')}>
          <BulletList items={output.meetingAgenda} numbered />
        </OutputCard>
        <OutputCard label="Takip e-postası" copyText={mail(output.followUpEmail)}>
          <p className="mb-3 border-b border-edge-soft pb-3 font-medium text-ink">{output.followUpEmail.subject}</p>
          <PlainText>{output.followUpEmail.body}</PlainText>
        </OutputCard>
      </div>
    </>
  )
}
