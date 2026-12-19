/**
 * MODÜL 02 — İletişim ve İçerik Asistanı
 * Tek bir etkinlik bilgisinden kanal kanal iletişim içerikleri.
 */
import { AtSign, Briefcase, Camera, ListChecks, Mail, MessageCircle, Smartphone, Text } from 'lucide-react'
import { useState } from 'react'
import { ModuleLayout } from '../../components/ai/ModuleLayout'
import { OutputCard, PlainText } from '../../components/ai/OutputCard'
import { BulletList } from '../../components/ui/List'
import { SelectField, TextArea, TextField } from '../../components/ui/Field'
import { demoInputs } from '../../data/demo-inputs'
import { useHandoff } from '../../services/handoff'
import { useGenerate } from '../../services/useGenerate'
import { ToneSchema, type ModuleInput, type ModuleOutput } from '../../shared/schemas'
import { metaById } from '../meta'

type Input = ModuleInput<'communication'>
type Output = ModuleOutput<'communication'>

const empty: Input = { eventName: '', description: '', date: '', location: '', audience: '', tone: 'Samimi' }

export function CommunicationModule() {
  const [input, setInput] = useState<Input>(empty)
  const [from, setFrom] = useState<string | null>(null)
  const { result, loading, error, run } = useGenerate('communication', (i) => `Duyuru seti: ${i.eventName}`)
  const set = (patch: Partial<Input>) => setInput((prev) => ({ ...prev, ...patch }))

  // Başka bir modülden (ör. Toplantı Asistanı) aktarılan etkinlik bilgisi
  useHandoff('communication', (h) => {
    const next = { ...empty, ...h.input }
    setInput(next)
    setFrom(h.from ?? null)
    if (h.autoRun && next.eventName && next.description) run(next)
  })

  return (
    <ModuleLayout
      meta={metaById.communication}
      submitLabel="İçerikleri oluştur"
      onSubmit={() => run(input)}
      onFillExample={() => setInput(demoInputs.communication)}
      loading={loading}
      error={error}
      result={result}
      emptyHint="Etkinlik bilgilerini girin; altı farklı kanal için içerik taslakları burada görünecek."
      loadingSteps={[
        'Etkinlik bilgisi okunuyor…',
        'Instagram gönderisi yazılıyor…',
        'Hikâye kareleri hazırlanıyor…',
        'E-posta ve WhatsApp duyurusu yazılıyor…',
        'LinkedIn paylaşımı ve kontrol listesi hazırlanıyor…',
      ]}
      form={
        <>
          {from && (
            <div className="rounded-md border border-info/20 bg-info-wash px-3 py-2 text-xs text-info">
              Bilgiler <strong>{from}</strong> modülünden aktarıldı.
            </div>
          )}
          <TextField label="Etkinlik adı" required value={input.eventName} onChange={(e) => set({ eventName: e.target.value })} />
          <TextArea
            label="Etkinlik açıklaması"
            required
            rows={4}
            value={input.description}
            onChange={(e) => set({ description: e.target.value })}
          />
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-1 2xl:grid-cols-2">
            <TextField label="Tarih" value={input.date} onChange={(e) => set({ date: e.target.value })} placeholder="15 Ocak 2027, 13.00" />
            <TextField label="Yer" value={input.location} onChange={(e) => set({ location: e.target.value })} />
          </div>
          <TextField label="Hedef kitle" value={input.audience} onChange={(e) => set({ audience: e.target.value })} />
          <SelectField
            label="İletişim tonu"
            options={ToneSchema.options}
            value={input.tone}
            onChange={(e) => set({ tone: e.target.value as Input['tone'] })}
          />
        </>
      }
    >
      {result && <CommunicationResult output={result.output} />}
    </ModuleLayout>
  )
}

function CommunicationResult({ output }: { output: Output }) {
  const email = `Konu: ${output.email.subject}\n\n${output.email.body}`

  return (
    <>
      <div className="grid gap-4 2xl:grid-cols-[1.25fr_1fr]">
        <OutputCard label="Instagram gönderisi" icon={<Camera size={14} />} copyText={output.instagramPost}>
          <PlainText>{output.instagramPost}</PlainText>
        </OutputCard>

        <OutputCard label="Instagram hikâyesi" icon={<Smartphone size={14} />} copyText={output.instagramStory.join('\n\n')}>
          <div className="grid grid-cols-3 gap-2.5">
            {output.instagramStory.map((frame, i) => (
              <div
                key={i}
                className="relative flex aspect-[9/16] flex-col justify-end overflow-hidden rounded-md bg-bordo p-3 text-white"
              >
                <span className="absolute top-2.5 left-3 font-mono text-[10px] tracking-[0.14em] text-white/70">
                  KARE {i + 1}/{output.instagramStory.length}
                </span>
                <img src="/brand/mark-white.svg" alt="" className="pointer-events-none absolute top-2.5 right-3 w-4 opacity-60" />
                <p className="font-serif text-[15px] leading-snug">{frame}</p>
              </div>
            ))}
          </div>
        </OutputCard>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <OutputCard label="WhatsApp duyurusu" icon={<MessageCircle size={14} />} copyText={output.whatsapp}>
          <PlainText>{output.whatsapp}</PlainText>
        </OutputCard>
        <OutputCard label="LinkedIn paylaşımı" icon={<Briefcase size={14} />} copyText={output.linkedin}>
          <PlainText>{output.linkedin}</PlainText>
        </OutputCard>
      </div>

      <OutputCard label="E-posta daveti" icon={<Mail size={14} />} copyText={email}>
        <div className="mb-3 flex items-baseline gap-3 border-b border-edge-soft pb-3">
          <span className="kicker text-muted">Konu</span>
          <span className="font-medium text-ink">{output.email.subject}</span>
        </div>
        <PlainText>{output.email.body}</PlainText>
      </OutputCard>

      <div className="grid gap-4 lg:grid-cols-2">
        <OutputCard label="Kısa açıklama" icon={<Text size={14} />} copyText={output.shortDescription}>
          <p className="font-serif text-[18px] leading-snug text-ink">{output.shortDescription}</p>
        </OutputCard>
        <OutputCard label="Yayın öncesi kontrol listesi" icon={<ListChecks size={14} />} className="border-bordo/25">
          <BulletList items={output.reviewChecklist} />
        </OutputCard>
      </div>
      <p className="flex items-center gap-2 text-xs text-muted">
        <AtSign size={13} /> Hashtag ve etiketlerin doğruluğunu ve kurumsal hesap adlarını kontrol edin.
      </p>
    </>
  )
}
