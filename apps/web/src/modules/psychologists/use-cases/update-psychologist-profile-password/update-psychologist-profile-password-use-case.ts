import { HttpClient } from '@frontend/common/protocols'
import { ApiError, ApiSuccess } from '@frontend/common/types'
import { handleApiResponse } from '@frontend/common/utils'

import { Either } from '@shared/contracts'

import {
  UpdatePsychologistProfilePasswordUseCaseInput,
  UpdatePsychologistProfilePasswordUseCaseInterface,
  UpdatePsychologistProfilePasswordUseCaseOutputError,
  UpdatePsychologistProfilePasswordUseCaseOutputSuccess,
} from './update-psychologist-profile-password-use-case.interface'

export class ApiUpdatePsychologistProfilePasswordUseCase
  implements UpdatePsychologistProfilePasswordUseCaseInterface
{
  constructor(
    private readonly url: string,
    private readonly httpClient: HttpClient
  ) {}

  execute = async ({
    password,
  }: UpdatePsychologistProfilePasswordUseCaseInput): Promise<
    Either<
      UpdatePsychologistProfilePasswordUseCaseOutputError,
      UpdatePsychologistProfilePasswordUseCaseOutputSuccess
    >
  > => {
    const response = await this.httpClient.request<
      ApiSuccess<UpdatePsychologistProfilePasswordUseCaseOutputSuccess>,
      ApiError<UpdatePsychologistProfilePasswordUseCaseOutputError>
    >({
      method: 'patch',
      url: this.url,
      body: { password },
    })

    return handleApiResponse<
      UpdatePsychologistProfilePasswordUseCaseOutputSuccess,
      UpdatePsychologistProfilePasswordUseCaseOutputError
    >(response)
  }
}
