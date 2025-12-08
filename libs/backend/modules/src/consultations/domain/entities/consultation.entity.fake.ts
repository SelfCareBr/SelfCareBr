import {
  ConsultationStatus,
  ConsultationStatusTypes,
  DeletedAt,
  ScheduledAt,
  Uuid,
} from '@backend/shared/value-objects'

import { Consultation } from './consultation.entity'

type ConsultationOverrides = {
  id?: string
  userId?: string
  psychologistId?: string
  scheduledAt?: Date
  status?: ConsultationStatusTypes
  deletedAt?: Date | null
}

export function createFakeConsultation(overrides?: ConsultationOverrides): Consultation {
  const id = overrides?.id ?? null
  const userId = overrides?.userId ?? '00000000-0000-0000-0000-000000000001'
  const psychologistId = overrides?.psychologistId ?? '00000000-0000-0000-0000-000000000002'
  const scheduledAt = overrides?.scheduledAt ?? new Date('2025-01-01T09:00:00Z')
  const status = overrides?.status ?? ConsultationStatusTypes.SCHEDULED
  const deletedAt = overrides?.deletedAt ?? null

  const idProps = id ? (Uuid.create(id).value as Uuid) : null
  const userIdProps = Uuid.create(userId).value as Uuid
  const psychologistIdProps = Uuid.create(psychologistId).value as Uuid
  const scheduledAtProps = ScheduledAt.create(scheduledAt).value as ScheduledAt
  const statusProps = ConsultationStatus.create(status).value as ConsultationStatus
  const deletedAtProps = deletedAt ? (DeletedAt.create(deletedAt).value as DeletedAt) : null

  return Consultation.create({
    props: {
      userId: userIdProps,
      psychologistId: psychologistIdProps,
      scheduledAt: scheduledAtProps,
      status: statusProps,
      deletedAt: deletedAtProps,
    },
    id: idProps,
    createdAt: null,
    updatedAt: null,
  })
}
