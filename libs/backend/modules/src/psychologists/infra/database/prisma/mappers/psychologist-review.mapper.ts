import { CreatedAt, Description, Rating, UpdatedAt, Uuid } from '@backend/shared/value-objects'
import { Prisma, PsychologistReviewModel } from '@prisma/client'

import { PsychologistReview } from '../../../../domain/entities/psychologist-review.entity'

export class PsychologistReviewMapper {
  static toDomain(model: PsychologistReviewModel): PsychologistReview {
    const id = Uuid.create(model.id).value as Uuid
    const psychologistId = Uuid.create(model.psychologistId).value as Uuid
    const userId = Uuid.create(model.userId).value as Uuid
    const rating = Rating.create(model.rating).value as Rating
    const comment = model.comment ? (Description.create(model.comment).value as Description) : null
    const createdAt = CreatedAt.create(model.createdAt).value as CreatedAt
    const updatedAt = UpdatedAt.create(model.updatedAt).value as UpdatedAt

    return PsychologistReview.create({
      props: { psychologistId, userId, rating, comment },
      id,
      createdAt,
      updatedAt,
    })
  }

  static toModel(entity: PsychologistReview): Prisma.PsychologistReviewModelUncheckedCreateInput {
    return {
      id: entity.id.value,
      psychologistId: entity.psychologistId,
      userId: entity.userId,
      rating: entity.rating,
      comment: entity.comment,
      createdAt: entity.createdAt.value,
      updatedAt: entity.updatedAt.value,
    }
  }
}
