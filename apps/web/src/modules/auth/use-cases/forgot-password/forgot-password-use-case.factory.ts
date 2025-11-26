import { HttpClient } from '@frontend/common/protocols'
import { ApiError, ApiSuccess } from '@frontend/common/types'
import { handleApiResponse } from '@frontend/common/utils'

import { Either } from '@shared/contracts'

import {
  ForgotPasswordUseCaseInput,
  ForgotPasswordUseCaseInterface,
  ForgotPasswordUseCaseOutputError,
  ForgotPasswordUseCaseOutputSuccess,
} from './forgot-password.use-case.interface'

export class ApiForgotPasswordUseCase implements ForgotPasswordUseCaseInterface {
  constructor(
    private readonly url: string,
    private readonly httpClient: HttpClient
  ) {}

  execute = async (
    input: ForgotPasswordUseCaseInput
  ): Promise<Either<ForgotPasswordUseCaseOutputError, ForgotPasswordUseCaseOutputSuccess>> => {
    const response = await this.httpClient.request<
      ApiSuccess<ForgotPasswordUseCaseOutputSuccess>,
      ApiError<ForgotPasswordUseCaseOutputError>
    >({
      url: this.url,
      method: 'post',
      body: input,
    })

    return handleApiResponse(response)
  }
}
