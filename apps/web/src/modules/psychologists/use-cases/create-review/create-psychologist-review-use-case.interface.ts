import { UnexpectedError } from '@frontend/common/utils'

import { Either } from '@shared/contracts'

export type CreatePsychologistReviewUseCaseInput = {
  psychologistId: string
  rating: number
  comment?: string
}

export type CreatePsychologistReviewUseCaseSuccess = {
  review: {
    id: string
    rating: number
    comment: string | null
    createdAt: string
    updatedAt: string
  }
}

export type CreatePsychologistReviewUseCaseError = UnexpectedError

export interface CreatePsychologistReviewUseCaseInterface {
  execute(
    input: CreatePsychologistReviewUseCaseInput
  ): Promise<Either<CreatePsychologistReviewUseCaseError, CreatePsychologistReviewUseCaseSuccess>>
}
