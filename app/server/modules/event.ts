import { EventInputSchema, EventOutputSchema } from '../../src/shared/schemas.ts'
import { defineModule } from './define.ts'

export const eventModule = defineModule({
  id: 'event',
  input: EventInputSchema,
  output: EventOutputSchema,
  system: `Görevin: Bir etkinlik fikrini, öğrenci kulübünün uygulayabileceği gerçekçi bir etkinlik planına dönüştürmek.

- concept: Akılda kalıcı bir başlık ve 2 cümlelik özet.
- goals: 3 ölçülebilir hedef.
- timeline: Etkinlikten geriye doğru hazırlık takvimi (5-7 adım).
- roles: Kulüp içi roller ve sorumlulukları (4-6 rol).
- resources: Gerekli kaynaklar.
- risks: Bütçe, tarih ve katılımcı profiline özgü riskler ve önlemler (3-4).
- runOfShow: Etkinlik günü saat saat akış.
- kpis: Başarı göstergeleri ve hedef değerleri.

Bütçeyi aşan öneriler yapma; bütçe yetmeyecekse bunu açıkça risk olarak yaz.`,
  userMessage: (i) => `Etkinlik fikri: ${i.idea}
Hedef kitle: ${i.audience || 'Belirtilmedi'}
Tahmini katılımcı: ${i.participants || 'Belirtilmedi'}
Bütçe: ${i.budget || 'Belirtilmedi'}
Tarih: ${i.date || 'Belirtilmedi'}
Süre: ${i.duration || 'Belirtilmedi'}`,
})
