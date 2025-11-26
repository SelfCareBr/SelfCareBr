import { HttpClient } from '@frontend/common/protocols'
import { ApiError, ApiSuccess } from '@frontend/common/types'
import { handleApiResponse } from '@frontend/common/utils'

import { Either } from '@shared/contracts'

import {
  ForgotPasswordConfirmUseCaseInput,
  ForgotPasswordConfirmUseCaseInterface,
  ForgotPasswordConfirmUseCaseOutputError,
  ForgotPasswordConfirmUseCaseOutputSuccess,
} from './forgot-password-confirm-use-case.interface'

export class ApiForgotPasswordConfirmUseCase implements ForgotPasswordConfirmUseCaseInterface {
  constructor(
    private readonly url: string,
    private readonly httpClient: HttpClient
  ) {}

  execute = async (
    input: ForgotPasswordConfirmUseCaseInput
  ): Promise<
    Either<ForgotPasswordConfirmUseCaseOutputError, ForgotPasswordConfirmUseCaseOutputSuccess>
  > => {
    const response = await this.httpClient.request<
      ApiSuccess<ForgotPasswordConfirmUseCaseOutputSuccess>,
      ApiError<ForgotPasswordConfirmUseCaseOutputError>
    >({
      url: this.url,
      method: 'post',
      body: input,
    })

    return handleApiResponse(response)
  }
}
