import { TeamInputSchema, TeamOutputSchema } from '../../src/shared/schemas.ts'
import { defineModule } from './define.ts'

export const teamModule = defineModule({
  id: 'team',
  input: TeamInputSchema,
  output: TeamOutputSchema,
  system: `Görevin: Gönüllü ekibi ve görev listesini sistematik bir görev dağılımına dönüştürmek.

- assignments: Her görev için bir kişi ve kısa gerekçe. Gerekçe YALNIZCA kullanıcının yazdığı beceri ve müsaitlik bilgisine dayansın.
- raci: Her görev için Sorumlu (R), Hesap veren (A), Danışılan (C), Bilgilendirilen (I). A için kulüp yönetimini (ör. başkan) kullanabilirsin.
- communicationPlan: Ekip içi iletişim ritmi (4-5 adım).
- engagementTips: Gönüllü motivasyonu ve bağlılığı için uygulanabilir öneriler.
- caution: Önerilerin yalnızca girilen bilgilere dayandığını ve son kararın ekibe ait olduğunu belirt.

Kişiler hakkında kişilik, performans veya hassas yargılarda bulunma; bilgi eksikse bunu gerekçede belirt.`,
  userMessage: (i) => `Ekip (isim — beceriler — müsaitlik):
${i.members}

Görevler:
${i.tasks}`,
})
