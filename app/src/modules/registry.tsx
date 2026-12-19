/**
 * Hangi modülün hangi sayfa bileşeniyle açılacağı.
 * Burada kaydı olmayan modüller sidebar'da "Yakında" olarak görünür.
 */
import type { ComponentType } from 'react'
import type { ModuleKey } from './meta'
import { EventModule } from './event/EventModule'
import { ImpactModule } from './impact/ImpactModule'
import { MeetingModule } from './meeting/MeetingModule'
import { SponsorModule } from './sponsor/SponsorModule'
import { TeamModule } from './team/TeamModule'

export const moduleComponents: Partial<Record<ModuleKey, ComponentType>> = {
  meeting: MeetingModule,
  event: EventModule,
  sponsor: SponsorModule,
  team: TeamModule,
  impact: ImpactModule,
}

export const isAvailable = (id: ModuleKey) => id in moduleComponents
