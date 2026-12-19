/**
 * Modüllerin girdi/çıktı sözleşmeleri.
 *
 * Bu dosya hem tarayıcı (src/) hem sunucu (server/) tarafından kullanılır.
 * Sunucu, çıktı şemalarını Claude'a "yapılandırılmış çıktı" (structured output)
 * olarak verir; böylece yanıt her zaman bu şemaya uyan JSON olarak döner.
 * Tarayıcı aynı şemalardan TypeScript tiplerini türetir.
 */
import { z } from 'zod'

/* ───────────────────────── Ortak parçalar ───────────────────────── */

export const RiskSchema = z.object({
  risk: z.string().describe('Riskin kısa tanımı'),
  mitigation: z.string().describe('Riski azaltmak için somut önlem'),
})

export const EmailSchema = z.object({
  subject: z.string(),
  body: z.string(),
})

/* ───────────────────── 1. Toplantı Asistanı ───────────────────── */

export const MeetingInputSchema = z.object({
  notes: z.string().min(1),
})

export const TaskStatusSchema = z.enum(['Bekliyor', 'Devam ediyor', 'Tamamlandı'])

export const MeetingOutputSchema = z.object({
  summary: z.string().describe('Toplantının 2-3 cümlelik özeti'),
  decisions: z.array(z.string()).describe('Alınan kararlar'),
  tasks: z.array(
    z.object({
      task: z.string(),
      owner: z.string().describe('Notlarda geçen sorumlu kişi; yoksa "Atanmadı"'),
      deadline: z.string().describe('Notlarda geçen tarih; yoksa "Belirtilmedi"'),
      status: TaskStatusSchema,
    }),
  ),
  risks: z.array(RiskSchema),
  nextMeetingAgenda: z.array(z.string()),
  eventBrief: z
    .object({
      hasEvent: z.boolean().describe('Notlarda planlanan bir etkinlik var mı?'),
      name: z.string(),
      description: z.string(),
      date: z.string(),
      location: z.string(),
      audience: z.string(),
    })
    .describe('Notlarda bir etkinlik geçiyorsa duyuru üretmek için özet bilgisi'),
})

// @stage:communication
/* ─────────────────── 2. İletişim ve İçerik Asistanı ─────────────────── */

export const ToneSchema = z.enum(['Samimi', 'Kurumsal', 'Heyecanlı', 'Akademik'])

export const CommunicationInputSchema = z.object({
  eventName: z.string().min(1),
  description: z.string().min(1),
  date: z.string(),
  location: z.string(),
  audience: z.string(),
  tone: ToneSchema,
})

export const CommunicationOutputSchema = z.object({
  instagramPost: z.string().describe('Instagram gönderi metni, sonunda hashtagler'),
  instagramStory: z.array(z.string()).describe('3 kareden oluşan hikâye metinleri'),
  whatsapp: z.string().describe('WhatsApp grup duyurusu, kısa ve okunaklı'),
  email: EmailSchema.describe('E-posta daveti'),
  linkedin: z.string().describe('LinkedIn paylaşımı'),
  shortDescription: z.string().describe('Etkinlik platformları için 1-2 cümlelik açıklama'),
  reviewChecklist: z.array(z.string()).describe('Yayınlamadan önce insanın kontrol etmesi gerekenler'),
})
// @stage:end

/* ─────────────────── 3. Etkinlik Tasarım Asistanı ─────────────────── */

export const EventInputSchema = z.object({
  idea: z.string().min(1),
  audience: z.string(),
  participants: z.string(),
  budget: z.string(),
  date: z.string(),
  duration: z.string(),
})

export const EventOutputSchema = z.object({
  concept: z.object({ title: z.string(), summary: z.string() }),
  goals: z.array(z.string()),
  timeline: z.array(z.object({ when: z.string(), task: z.string() })).describe('Hazırlık takvimi'),
  roles: z.array(z.object({ role: z.string(), responsibilities: z.string() })),
  resources: z.array(z.string()),
  risks: z.array(RiskSchema),
  runOfShow: z.array(z.object({ time: z.string(), activity: z.string() })).describe('Etkinlik günü akışı'),
  kpis: z.array(z.object({ metric: z.string(), target: z.string() })),
})

/* ─────────────────── 4. Sponsorluk ve Paydaş Asistanı ─────────────────── */

export const SponsorInputSchema = z.object({
  event: z.string().min(1),
  sponsorCategory: z.string(),
  goal: z.string(),
  audience: z.string(),
  benefits: z.string(),
})

export const SponsorOutputSchema = z.object({
  valueProposition: z.string(),
  outreachEmail: EmailSchema,
  packages: z.array(
    z.object({
      name: z.string(),
      offer: z.array(z.string()).describe('Sponsora sunulanlar'),
      ask: z.string().describe('Kulübün talebi (tutar yazılmaz, "kulüp belirler" denir)'),
    }),
  ),
  meetingAgenda: z.array(z.string()),
  followUpEmail: EmailSchema,
  caution: z.string().describe('Bu taslak hakkında dürüst uyarı'),
})

/* ─────────────────── 5. Gönüllü ve Ekip Yönetimi ─────────────────── */

export const TeamInputSchema = z.object({
  members: z.string().min(1),
  tasks: z.string().min(1),
})

export const TeamOutputSchema = z.object({
  assignments: z.array(z.object({ task: z.string(), assignee: z.string(), reason: z.string() })),
  raci: z.array(
    z.object({
      task: z.string(),
      responsible: z.string(),
      accountable: z.string(),
      consulted: z.string(),
      informed: z.string(),
    }),
  ),
  communicationPlan: z.array(z.object({ when: z.string(), channel: z.string(), message: z.string() })),
  engagementTips: z.array(z.string()),
  caution: z.string(),
})

/* ─────────────────── 6. Sosyal Etki ve Raporlama ─────────────────── */

export const IndicatorStatusSchema = z.enum(['Ölçüldü', 'Tahmin', 'Ölçülmedi'])

export const ImpactInputSchema = z.object({
  event: z.string().min(1),
  participants: z.string(),
  feedback: z.string(),
  outcomes: z.string(),
})

export const ImpactOutputSchema = z.object({
  reportSummary: z.string(),
  highlights: z.array(z.string()),
  indicators: z.array(
    z.object({
      indicator: z.string(),
      value: z.string(),
      status: IndicatorStatusSchema.describe('Veride yoksa "Tahmin" ya da "Ölçülmedi"'),
    }),
  ),
  improvements: z.array(z.string()),
  impactSummary: z.string(),
})

/* ───────────────────────── Kayıt ───────────────────────── */

export const moduleSchemas = {
  meeting: { input: MeetingInputSchema, output: MeetingOutputSchema },
  // @stage:communication
  communication: { input: CommunicationInputSchema, output: CommunicationOutputSchema },
  // @stage:end
  event: { input: EventInputSchema, output: EventOutputSchema },
  sponsor: { input: SponsorInputSchema, output: SponsorOutputSchema },
  team: { input: TeamInputSchema, output: TeamOutputSchema },
  impact: { input: ImpactInputSchema, output: ImpactOutputSchema },
} as const

export type ModuleId = keyof typeof moduleSchemas
export type ModuleInput<M extends ModuleId> = z.infer<(typeof moduleSchemas)[M]['input']>
export type ModuleOutput<M extends ModuleId> = z.infer<(typeof moduleSchemas)[M]['output']>

/** Sunucunun /api/generate yanıtı */
export type GenerateResponse<M extends ModuleId = ModuleId> = {
  mode: 'live' | 'demo'
  /** Demo moduna neden düşüldü (anahtar yok, API hatası, zorlanmış demo…) */
  notice?: string
  model?: string
  durationMs: number
  output: ModuleOutput<M>
}
