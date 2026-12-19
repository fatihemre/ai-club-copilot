/**
 * Hangi modülün hangi sayfa bileşeniyle açılacağı.
 * Burada kaydı olmayan modüller sidebar'da "Yakında" olarak görünür.
 */
import type { ComponentType } from 'react'
import type { ModuleId } from '../shared/schemas'
import { CommunicationModule } from './communication/CommunicationModule'
import { EventModule } from './event/EventModule'
import { ImpactModule } from './impact/ImpactModule'
import { MeetingModule } from './meeting/MeetingModule'
import { SponsorModule } from './sponsor/SponsorModule'
import { TeamModule } from './team/TeamModule'

export const moduleComponents: Partial<Record<ModuleId, ComponentType>> = {
  meeting: MeetingModule,
  communication: CommunicationModule,
  event: EventModule,
  sponsor: SponsorModule,
  team: TeamModule,
  impact: ImpactModule,
}

export const isAvailable = (id: ModuleId) => id in moduleComponents
