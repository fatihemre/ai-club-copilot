import { ImpactInputSchema, ImpactOutputSchema } from '../../src/shared/schemas.ts'
import { defineModule } from './define.ts'

export const impactModule = defineModule({
  id: 'impact',
  input: ImpactInputSchema,
  output: ImpactOutputSchema,
  system: `Görevin: Gerçekleşmiş bir etkinliğin verilerinden değerlendirme ve sosyal etki raporu hazırlamak.

- reportSummary: Sayılarla desteklenen kısa değerlendirme.
- highlights: Öne çıkan bulgular (geri bildirimlere dayanarak).
- indicators: Başarı göstergeleri. Veride olan her değer için status "Ölçüldü". Veride olmayan ama makul tahmin edilebilen değerler için "Tahmin" ve değerin yanına "(tahmini)". Hiç verisi olmayan göstergeler için "Ölçülmedi" ve değer "Veri yok".
- improvements: Geri bildirimlerden çıkan somut iyileştirme önerileri.
- impactSummary: Kısa, abartısız sosyal etki özeti; uzun vadeli etkinin nasıl izleneceğini öner.

Gerçekleşmemiş bir sonucu gerçekleşmiş gibi yazma. Oranları verilen sayılardan doğru hesapla.`,
  userMessage: (i) => `Etkinlik: ${i.event}
Katılım bilgileri: ${i.participants || 'Belirtilmedi'}
Geri bildirimler:
${i.feedback || 'Belirtilmedi'}
Elde edilen sonuçlar: ${i.outcomes || 'Belirtilmedi'}`,
})
