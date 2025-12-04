import {
  ConsultationStatus,
  ConsultationStatusTypes,
  DeletedAt,
  ScheduledAt,
  Uuid,
} from '@backend/shared/value-objects'

import { Consultation } from './consultation.entity'
import { createFakeConsultation } from './consultation.entity.fake'

describe('Entity - Consultation', () => {
  test('create e getters', () => {
    const userId = Uuid.create('00000000-0000-0000-0000-000000000010').value as Uuid
    const psychologistId = Uuid.create('00000000-0000-0000-0000-000000000011').value as Uuid
    const scheduledAt = ScheduledAt.create(new Date('2025-02-02T11:00:00Z')).value as ScheduledAt
    const status = ConsultationStatus.create(ConsultationStatusTypes.SCHEDULED)
      .value as ConsultationStatus

    const consultation = Consultation.create({
      props: {
        userId,
        psychologistId,
        scheduledAt,
        status,
        deletedAt: null,
      },
      id: null,
      createdAt: null,
      updatedAt: null,
    })

    expect(consultation.userId).toEqual(userId.value)
    expect(consultation.psychologistId).toEqual(psychologistId.value)
    expect(consultation.scheduledAt.toISOString()).toEqual(scheduledAt.value.toISOString())
    expect(consultation.status).toEqual(ConsultationStatusTypes.SCHEDULED)
  })

  test('toPresentation', () => {
    const consultation = createFakeConsultation()
    const presentation = consultation.toPresentation()

    expect(presentation).toEqual({
      id: consultation.id.value,
      userId: consultation.userId,
      psychologistId: consultation.psychologistId,
      scheduledAt: consultation.scheduledAt.toISOString(),
      status: consultation.status,
      createdAt: consultation.createdAt.value.toISOString(),
      updatedAt: consultation.updatedAt.value.toISOString(),
      deletedAt: null,
    })
  })

  test('updateStatus e cancel', () => {
    const consultation = createFakeConsultation()
    const newStatus = ConsultationStatus.create(ConsultationStatusTypes.COMPLETED)
      .value as ConsultationStatus
    const deletedAt = DeletedAt.create(new Date()).value as DeletedAt

    consultation.updateStatus(newStatus)
    consultation.cancel(deletedAt)

    expect(consultation.status).toEqual(ConsultationStatusTypes.COMPLETED)
    expect(consultation.deletedAt?.value).toEqual(deletedAt.value)
  })
})
