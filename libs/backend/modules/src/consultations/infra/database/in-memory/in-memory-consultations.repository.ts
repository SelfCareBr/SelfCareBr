import { Uuid } from '@backend/shared/value-objects'

import {
  ConsultationsRepositoryInterface,
  FindBySlotInput,
  FindByUserSlotInput,
} from '../../../domain/contracts/database/repositories'
import { Consultation } from '../../../domain/entities'

export class InMemoryConsultationsRepository implements ConsultationsRepositoryInterface {
  private items: Consultation[] = []

  constructor(items: Consultation[] = []) {
    this.items = items
  }

  async save(entity: Consultation): Promise<void> {
    const idx = this.items.findIndex((item) => item.id.value === entity.id.value)

    if (idx === -1) this.items.push(entity)
    else this.items[idx] = entity
  }

  async findById(id: Uuid): Promise<Consultation | null> {
    const found = this.items.find((c) => c.id.value === id.value && !c.deletedAt)
    return found ?? null
  }

  async findByPsychologistAndDate(input: FindBySlotInput): Promise<Consultation | null> {
    return (
      this.items.find(
        (c) =>
          c.psychologistId === input.psychologistId.value &&
          c.scheduledAt.getTime() === input.scheduledAt.getTime() &&
          !c.deletedAt
      ) ?? null
    )
  }

  async findByUserAndDate(input: FindByUserSlotInput): Promise<Consultation | null> {
    return (
      this.items.find(
        (c) =>
          c.userId === input.userId.value &&
          c.scheduledAt.getTime() === input.scheduledAt.getTime() &&
          !c.deletedAt
      ) ?? null
    )
  }

  async findManyByUser(userId: Uuid): Promise<Consultation[]> {
    return this.items.filter((c) => c.userId === userId.value && !c.deletedAt)
  }

  async findManyByUserIncludingCanceled(userId: Uuid): Promise<Consultation[]> {
    return this.items.filter((c) => c.userId === userId.value)
  }

  async findManyByPsychologist(psychologistId: Uuid): Promise<Consultation[]> {
    return this.items.filter((c) => c.psychologistId === psychologistId.value && !c.deletedAt)
  }

  async hasCompletedConsultationBetween(userId: Uuid, psychologistId: Uuid): Promise<boolean> {
    return this.items.some(
      (c) =>
        c.userId === userId.value &&
        c.psychologistId === psychologistId.value &&
        c.status === 'completed' &&
        !c.deletedAt
    )
  }
}
