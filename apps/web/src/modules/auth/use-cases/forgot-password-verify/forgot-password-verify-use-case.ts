import { HttpClient } from '@frontend/common/protocols'
import { ApiError, ApiSuccess } from '@frontend/common/types'
import { handleApiResponse } from '@frontend/common/utils'

import { Either } from '@shared/contracts'

import {
  ForgotPasswordVerifyUseCaseInput,
  ForgotPasswordVerifyUseCaseInterface,
  ForgotPasswordVerifyUseCaseOutputError,
  ForgotPasswordVerifyUseCaseOutputSuccess,
} from './forgot-password-verify-use-case.interface'

export class ApiForgotPasswordVerifyUseCase implements ForgotPasswordVerifyUseCaseInterface {
  constructor(
    private readonly url: string,
    private readonly httpClient: HttpClient
  ) {}

  execute = async (
    input: ForgotPasswordVerifyUseCaseInput
  ): Promise<
    Either<ForgotPasswordVerifyUseCaseOutputError, ForgotPasswordVerifyUseCaseOutputSuccess>
  > => {
    const response = await this.httpClient.request<
      ApiSuccess<ForgotPasswordVerifyUseCaseOutputSuccess>,
      ApiError<ForgotPasswordVerifyUseCaseOutputError>
    >({
      url: this.url,
      method: 'post',
      body: {
        cpf: input.cpf,
      },
    })

    return handleApiResponse(response)
  }
}
