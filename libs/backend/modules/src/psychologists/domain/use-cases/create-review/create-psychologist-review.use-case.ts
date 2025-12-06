import { Either, left, right } from '@backend/shared/contracts'
import {
  ConsultationActionNotAllowedError,
  ListOfEntities,
  NotFoundError,
} from '@backend/shared/errors'
import {
  ActivatedStatusFilter,
  ActivatedStatusFilterTypes,
  Description,
  Rating,
  Uuid,
} from '@backend/shared/value-objects'

import { ConsultationsRepositoryInterface } from '../../../../consultations/domain/contracts/database/repositories'
import {
  PsychologistReviewsRepositoryInterface,
  PsychologistsRepositoryInterface,
} from '../../contracts/database/repositories'
import { PsychologistReview } from '../../entities'

type Input = {
  psychologistId: Uuid
  userId: Uuid
  rating: number
  comment?: string | null
}

export namespace CreatePsychologistReviewUseCaseOutput {
  export type Error = NotFoundError | ConsultationActionNotAllowedError
  export type Success = {
    review: {
      id: string
      rating: number
      comment: string | null
      createdAt: string
      updatedAt: string
    }
  }
}

export class CreatePsychologistReviewUseCase {
  constructor(
    private psychologistsRepository: PsychologistsRepositoryInterface,
    private consultationsRepository: ConsultationsRepositoryInterface,
    private reviewsRepository: PsychologistReviewsRepositoryInterface
  ) {}

  async execute(
    input: Input
  ): Promise<
    Either<
      CreatePsychologistReviewUseCaseOutput.Error,
      CreatePsychologistReviewUseCaseOutput.Success
    >
  > {
    const psychologist = await this.psychologistsRepository.findFirst({
      filter: { id: input.psychologistId },
      activatedStatusFilter: ActivatedStatusFilter.create(ActivatedStatusFilterTypes.ONLY_ACTIVATED)
        .value as ActivatedStatusFilter,
    })
    if (!psychologist) return left(new NotFoundError(ListOfEntities.PSYCHOLOGIST))

    const hasCompleted = await this.consultationsRepository.hasCompletedConsultationBetween(
      input.userId,
      input.psychologistId
    )
    if (!hasCompleted) return left(new ConsultationActionNotAllowedError())

    const ratingOrError = Rating.create(input.rating)
    if (ratingOrError.isLeft()) return left(new ConsultationActionNotAllowedError())

    const comment =
      input.comment && input.comment.trim().length > 0
        ? (Description.create(input.comment).value as Description)
        : null

    const rating = ratingOrError.value

    const existing = await this.reviewsRepository.findByUserAndPsychologist(
      input.userId,
      input.psychologistId
    )

    const review =
      existing ??
      PsychologistReview.create({
        props: {
          psychologistId: input.psychologistId,
          userId: input.userId,
          rating,
          comment,
        },
        id: null,
        createdAt: null,
        updatedAt: null,
      })

    if (existing) {
      review.update(rating, comment)
    }

    await this.reviewsRepository.save(review)

    return right({
      review: {
        id: review.id.value,
        rating: review.rating,
        comment: review.comment,
        createdAt: review.createdAt.value.toISOString(),
        updatedAt: review.updatedAt.value.toISOString(),
      },
    })
  }
}
