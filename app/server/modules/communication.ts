import { CommunicationInputSchema, CommunicationOutputSchema } from '../../src/shared/schemas.ts'
import { defineModule } from './define.ts'

export const communicationModule = defineModule({
  id: 'communication',
  input: CommunicationInputSchema,
  output: CommunicationOutputSchema,
  system: `Görevin: Tek bir etkinlik bilgisinden, farklı kanallara uygun iletişim içerikleri üretmek.

Her kanalın kendi diline uy:
- instagramPost: Dikkat çekici ilk satır, kısa paragraflar, tarih/yer net, sonunda 4-6 hashtag.
- instagramStory: Tam 3 kare; her kare en fazla 12 kelime.
- whatsapp: Kısa, taranabilir; *kalın* vurgu kullanılabilir; kayıt için [link] yer tutucusu.
- email: Konu satırı + kibar, bilgilendirici gövde; kulüp adıyla imzala.
- linkedin: Profesyonel, değer odaklı; 2-3 hashtag.
- shortDescription: 1-2 cümle, etkinlik platformları için.
- reviewChecklist: Yayınlamadan önce bir insanın kontrol etmesi gereken 3-5 madde (eksik bilgi, doğrulanmamış iddia, link vb.).

Seçilen iletişim tonuna uy. Verilmeyen konuşmacı, sponsor veya ödül bilgisi uydurma.`,
  userMessage: (i) => `Etkinlik bilgileri:
- Etkinlik adı: ${i.eventName}
- Açıklama: ${i.description}
- Tarih: ${i.date || 'Belirtilmedi'}
- Yer: ${i.location || 'Belirtilmedi'}
- Hedef kitle: ${i.audience || 'Üniversite öğrencileri'}
- İletişim tonu: ${i.tone}
- Düzenleyen: İHÜ Dijital Gelecek Kulübü`,
})
