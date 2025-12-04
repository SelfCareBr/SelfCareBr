import {
  ConsultationStatus,
  CreatedAt,
  DeletedAt,
  ScheduledAt,
  UpdatedAt,
  Uuid,
} from '@backend/shared/value-objects'
import { ConsultationModel } from '@prisma/client'

import { Consultation } from '../../../../domain/entities'

export type ConsultationWithRelationsModel = ConsultationModel

export class ConsultationMapper {
  static toModel(entity: Consultation): ConsultationWithRelationsModel {
    return {
      id: entity.id.value,
      userId: entity.userId,
      psychologistId: entity.psychologistId,
      scheduledAt: entity.scheduledAt,
      status: entity.status,
      createdAt: entity.createdAt.value,
      updatedAt: entity.updatedAt.value,
      deletedAt: entity.deletedAt?.value ?? null,
    }
  }

  static toDomain(model: ConsultationWithRelationsModel): Consultation {
    const idProps = Uuid.create(model.id).value as Uuid
    const userIdProps = Uuid.create(model.userId).value as Uuid
    const psychologistIdProps = Uuid.create(model.psychologistId).value as Uuid
    const scheduledAtProps = ScheduledAt.create(model.scheduledAt).value as ScheduledAt
    const statusProps = ConsultationStatus.create(model.status).value as ConsultationStatus
    const createdAtProps = CreatedAt.create(model.createdAt).value as CreatedAt
    const updatedAtProps = UpdatedAt.create(model.updatedAt).value as UpdatedAt
    const deletedAtProps = model.deletedAt
      ? (DeletedAt.create(model.deletedAt).value as DeletedAt)
      : null

    return Consultation.create({
      props: {
        userId: userIdProps,
        psychologistId: psychologistIdProps,
        scheduledAt: scheduledAtProps,
        status: statusProps,
        deletedAt: deletedAtProps,
      },
      id: idProps,
      createdAt: createdAtProps,
      updatedAt: updatedAtProps,
    })
  }
}
