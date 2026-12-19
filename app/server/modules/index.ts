/**
 * Sunucudaki AI modülleri. Yeni bir modül eklemek için:
 * 1) src/shared/schemas.ts'e girdi/çıktı şemasını ekle
 * 2) bu klasöre <modül>.ts dosyasını ekle (system prompt + userMessage)
 * 3) aşağıdaki listeye kaydet
 */
// @stage:communication
import { communicationModule } from './communication.ts'
// @stage:end
import { eventModule } from './event.ts'
import { impactModule } from './impact.ts'
import { meetingModule } from './meeting.ts'
import { sponsorModule } from './sponsor.ts'
import { teamModule } from './team.ts'

export const serverModules = {
  meeting: meetingModule,
  // @stage:communication
  communication: communicationModule,
  // @stage:end
  event: eventModule,
  sponsor: sponsorModule,
  team: teamModule,
  impact: impactModule,
} as const
