import { Uuid } from '@backend/shared/value-objects'

import { PsychologistReviewsRepositoryInterface, ReviewsAggregate } from '../../../domain'
import { PsychologistReview } from '../../../domain/entities/psychologist-review.entity'

export class InMemoryPsychologistReviewsRepository
  implements PsychologistReviewsRepositoryInterface
{
  public items: PsychologistReview[] = []

  async save(review: PsychologistReview): Promise<void> {
    const idx = this.items.findIndex((r) => r.id.value === review.id.value)
    if (idx >= 0) this.items[idx] = review
    else this.items.push(review)
  }

  async findByUserAndPsychologist(
    userId: Uuid,
    psychologistId: Uuid
  ): Promise<PsychologistReview | null> {
    return (
      this.items.find(
        (r) => r.userId === userId.value && r.psychologistId === psychologistId.value
      ) ?? null
    )
  }

  async findManyByPsychologist(psychologistId: Uuid): Promise<PsychologistReview[]> {
    return this.items.filter((r) => r.psychologistId === psychologistId.value)
  }

  async findAggregatesByPsychologists(psychologistIds: Uuid[]): Promise<ReviewsAggregate[]> {
    const set = new Set(psychologistIds.map((id) => id.value))
    const aggregates: ReviewsAggregate[] = []

    for (const id of set) {
      const reviews = this.items.filter((r) => r.psychologistId === id)
      const count = reviews.length
      const average = count > 0 ? reviews.reduce((acc, r) => acc + r.rating, 0) / count : 0
      aggregates.push({ psychologistId: id, average, count })
    }

    return aggregates
  }
}
