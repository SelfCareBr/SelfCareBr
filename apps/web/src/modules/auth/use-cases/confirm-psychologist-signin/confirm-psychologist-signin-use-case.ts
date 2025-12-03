import { HttpClient } from '@frontend/common/protocols'
import { ApiError, ApiSuccess } from '@frontend/common/types'
import { handleApiResponse } from '@frontend/common/utils'

import { Either } from '@shared/contracts'

import {
  ConfirmPsychologistSignInUseCaseInput,
  ConfirmPsychologistSignInUseCaseInterface,
  ConfirmPsychologistSignInUseCaseOutputError,
  ConfirmPsychologistSignInUseCaseOutputSuccess,
} from './confirm-psychologist-signin-use-case.interface'

export class ApiConfirmPsychologistSignInUseCase
  implements ConfirmPsychologistSignInUseCaseInterface
{
  constructor(
    private readonly url: string,
    private readonly httpClient: HttpClient
  ) {}

  execute = async (
    input: ConfirmPsychologistSignInUseCaseInput
  ): Promise<
    Either<
      ConfirmPsychologistSignInUseCaseOutputError,
      ConfirmPsychologistSignInUseCaseOutputSuccess
    >
  > => {
    const response = await this.httpClient.request<
      ApiSuccess<ConfirmPsychologistSignInUseCaseOutputSuccess>,
      ApiError<ConfirmPsychologistSignInUseCaseOutputError>
    >({
      url: this.url,
      method: 'post',
      body: input,
    })

    return handleApiResponse(response)
  }
}
