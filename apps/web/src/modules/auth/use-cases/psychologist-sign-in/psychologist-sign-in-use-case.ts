import { HttpClient } from '@frontend/common/protocols'
import { ApiError, ApiSuccess } from '@frontend/common/types'
import { handleApiResponse } from '@frontend/common/utils'

import { Either } from '@shared/contracts'

import {
  PsychologistSignInUseCaseInput,
  PsychologistSignInUseCaseInterface,
  PsychologistSignInUseCaseOutputError,
  PsychologistSignInUseCaseOutputSuccess,
} from './psychologist-sign-in-use-case.interface'

export class ApiPsychologistSignInUseCase implements PsychologistSignInUseCaseInterface {
  constructor(
    private readonly url: string,
    private readonly httpClient: HttpClient
  ) {}

  execute = async (
    input: PsychologistSignInUseCaseInput
  ): Promise<
    Either<PsychologistSignInUseCaseOutputError, PsychologistSignInUseCaseOutputSuccess>
  > => {
    const response = await this.httpClient.request<
      ApiSuccess<PsychologistSignInUseCaseOutputSuccess>,
      ApiError<PsychologistSignInUseCaseOutputError>
    >({
      url: this.url,
      method: 'post',
      body: input,
    })

    return handleApiResponse(response)
  }
}
