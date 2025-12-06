import { PrismaClientManager, TransactionScope } from '@backend/shared/database'
import { Uuid } from '@backend/shared/value-objects'

import { PsychologistReviewsRepositoryInterface, ReviewsAggregate } from '../../../../domain'
import { PsychologistReview } from '../../../../domain/entities/psychologist-review.entity'
import { PsychologistReviewMapper } from '../mappers/psychologist-review.mapper'

export class PrismaPsychologistReviewsRepository implements PsychologistReviewsRepositoryInterface {
  constructor(
    private clientManager: PrismaClientManager,
    private transactionScope: TransactionScope
  ) {}

  async save(review: PsychologistReview): Promise<void> {
    const model = PsychologistReviewMapper.toModel(review)

    await this.transactionScope.run(async () => {
      const prisma = this.clientManager.getClient()

      await prisma.psychologistReviewModel.upsert({
        create: model,
        update: model,
        where: { id: model.id },
      })
    })
  }

  async findByUserAndPsychologist(
    userId: Uuid,
    psychologistId: Uuid
  ): Promise<PsychologistReview | null> {
    const prisma = this.clientManager.getClient()
    const model = await prisma.psychologistReviewModel.findFirst({
      where: { userId: userId.value, psychologistId: psychologistId.value },
    })
    return model ? PsychologistReviewMapper.toDomain(model) : null
  }

  async findManyByPsychologist(psychologistId: Uuid): Promise<PsychologistReview[]> {
    const prisma = this.clientManager.getClient()
    const models = await prisma.psychologistReviewModel.findMany({
      where: { psychologistId: psychologistId.value },
      orderBy: { createdAt: 'desc' },
    })
    return models.map(PsychologistReviewMapper.toDomain)
  }

  async findAggregatesByPsychologists(psychologistIds: Uuid[]): Promise<ReviewsAggregate[]> {
    const prisma = this.clientManager.getClient()
    if (psychologistIds.length === 0) return []

    const aggregates = await prisma.psychologistReviewModel.groupBy({
      by: ['psychologistId'],
      _avg: { rating: true },
      _count: true,
      where: {
        psychologistId: { in: psychologistIds.map((id) => id.value) },
      },
    })

    return aggregates.map((agg) => ({
      psychologistId: agg.psychologistId,
      average: agg._avg.rating ?? 0,
      count: agg._count,
    }))
  }
}
