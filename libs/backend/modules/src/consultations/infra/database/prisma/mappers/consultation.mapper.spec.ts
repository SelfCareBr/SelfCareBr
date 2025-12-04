import { createFakeConsultation } from '../../../../domain/entities'
import { ConsultationMapper } from './consultation.mapper'

describe('Mapper - Consultation', () => {
  test('toModel', () => {
    const entity = createFakeConsultation()

    const model = ConsultationMapper.toModel(entity)

    expect(model).toEqual({
      id: entity.id.value,
      userId: entity.userId,
      psychologistId: entity.psychologistId,
      scheduledAt: entity.scheduledAt,
      status: entity.status,
      createdAt: entity.createdAt.value,
      updatedAt: entity.updatedAt.value,
      deletedAt: entity.deletedAt?.value ?? null,
    })
  })

  test('toDomain', () => {
    const entity = createFakeConsultation()
    const model = ConsultationMapper.toModel(entity)

    const result = ConsultationMapper.toDomain(model)

    expect(result.toPresentation()).toEqual(entity.toPresentation())
  })
})
