import { Uuid } from '@backend/shared/value-objects'

import { PsychologistReview } from '../../../entities/psychologist-review.entity'

export type ReviewsAggregate = {
  psychologistId: string
  average: number
  count: number
}

export interface PsychologistReviewsRepositoryInterface {
  save(review: PsychologistReview): Promise<void>
  findByUserAndPsychologist(userId: Uuid, psychologistId: Uuid): Promise<PsychologistReview | null>
  findManyByPsychologist(psychologistId: Uuid): Promise<PsychologistReview[]>
  findAggregatesByPsychologists(psychologistIds: Uuid[]): Promise<ReviewsAggregate[]>
}
