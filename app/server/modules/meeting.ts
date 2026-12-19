import { MeetingInputSchema, MeetingOutputSchema } from '../../src/shared/schemas.ts'
import { defineModule } from './define.ts'

export const meetingModule = defineModule({
  id: 'meeting',
  input: MeetingInputSchema,
  output: MeetingOutputSchema,
  system: `Görevin: Öğrenci kulübü toplantı notlarını yapılandırılmış bir toplantı çıktısına dönüştürmek.

- summary: 2-3 cümlelik özet.
- decisions: Yalnızca notlarda açıkça alınmış kararlar.
- tasks: Her yapılacak iş için sorumlu ve son tarih. Notlarda sorumlu yoksa "Atanmadı", tarih yoksa "Belirtilmedi" yaz. Yeni toplantıdan çıkan işlerin durumu "Bekliyor" olsun.
- risks: Notlardan çıkarılabilen gerçekçi riskler ve somut önlemler (en fazla 4).
- nextMeetingAgenda: Bir sonraki toplantıda takip edilmesi gereken başlıklar.
- eventBrief: Notlarda planlanan bir etkinlik varsa hasEvent=true ve duyuru hazırlamak için gereken bilgiler; yoksa hasEvent=false ve diğer alanlar boş metin.`,
  userMessage: (input) => `Toplantı notları:\n"""\n${input.notes}\n"""`,
})
