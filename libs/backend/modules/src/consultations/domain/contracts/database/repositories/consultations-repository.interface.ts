import { Uuid } from '@backend/shared/value-objects'

import { Consultation } from '../../../entities'

export type FindBySlotInput = {
  psychologistId: Uuid
  scheduledAt: Date
}

export type FindByUserSlotInput = {
  userId: Uuid
  scheduledAt: Date
}

export interface ConsultationsRepositoryInterface {
  save(entity: Consultation): Promise<void>
  findById(id: Uuid): Promise<Consultation | null>
  findByPsychologistAndDate(input: FindBySlotInput): Promise<Consultation | null>
  findByUserAndDate(input: FindByUserSlotInput): Promise<Consultation | null>
  findManyByUser(userId: Uuid): Promise<Consultation[]>
  findManyByUserIncludingCanceled(userId: Uuid): Promise<Consultation[]>
  findManyByPsychologist(psychologistId: Uuid): Promise<Consultation[]>
  hasCompletedConsultationBetween(userId: Uuid, psychologistId: Uuid): Promise<boolean>
}
