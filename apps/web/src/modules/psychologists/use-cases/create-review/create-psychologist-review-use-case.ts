import { HttpClient } from '@frontend/common/protocols'
import { ApiError, ApiSuccess } from '@frontend/common/types'
import { handleApiResponse } from '@frontend/common/utils'

import { Either } from '@shared/contracts'

import {
  CreatePsychologistReviewUseCaseError,
  CreatePsychologistReviewUseCaseInput,
  CreatePsychologistReviewUseCaseInterface,
  CreatePsychologistReviewUseCaseSuccess,
} from './create-psychologist-review-use-case.interface'

export class ApiCreatePsychologistReviewUseCase
  implements CreatePsychologistReviewUseCaseInterface
{
  constructor(
    private readonly baseUrl: string,
    private readonly httpClient: HttpClient
  ) {}

  execute = async (
    input: CreatePsychologistReviewUseCaseInput
  ): Promise<
    Either<CreatePsychologistReviewUseCaseError, CreatePsychologistReviewUseCaseSuccess>
  > => {
    const response = await this.httpClient.request<
      ApiSuccess<CreatePsychologistReviewUseCaseSuccess>,
      ApiError<CreatePsychologistReviewUseCaseError>
    >({
      url: `${this.baseUrl}/${input.psychologistId}/reviews`,
      method: 'post',
      body: {
        rating: input.rating,
        comment: input.comment,
      },
    })

    return handleApiResponse(response)
  }
}
