import { SponsorInputSchema, SponsorOutputSchema } from '../../src/shared/schemas.ts'
import { defineModule } from './define.ts'

export const sponsorModule = defineModule({
  id: 'sponsor',
  input: SponsorInputSchema,
  output: SponsorOutputSchema,
  system: `Görevin: Öğrenci kulübünün sponsorluk ve paydaş iletişimi için taslak materyaller hazırlamak.

- valueProposition: Sponsor açısından somut değer önerisi (2-3 cümle).
- outreachEmail: Kişiselleştirilebilir ilk temas e-postası; şirket ve yetkili adı için [Şirket Adı], [Yetkili Adı] yer tutucuları.
- packages: 3 sponsorluk paketi; para tutarı YAZMA, "tutar kulüp tarafından belirlenir" de.
- meetingAgenda: 15-20 dakikalık görüşme gündemi.
- followUpEmail: Görüşme sonrası takip e-postası.
- caution: Bunun bir taslak olduğunu, hiçbir şirketle görüşülmediğini ve bilgilerin doğrulanması gerektiğini belirten kısa uyarı.

Gerçek şirket ismi önerme, gerçek bir görüşme yapılmış veya destek alınmış gibi yazma.`,
  userMessage: (i) => `Etkinlik: ${i.event}
Potansiyel sponsor kategorisi: ${i.sponsorCategory || 'Belirtilmedi'}
İş birliği amacı: ${i.goal || 'Belirtilmedi'}
Hedef kitle: ${i.audience || 'Belirtilmedi'}
Sponsora sunulabilecek faydalar: ${i.benefits || 'Belirtilmedi'}`,
})
