import { HttpClient } from '@frontend/common/protocols'
import { ApiError, ApiSuccess } from '@frontend/common/types'
import { handleApiResponse } from '@frontend/common/utils'

import { Either } from '@shared/contracts'

import {
  ConfirmSignInUseCaseInput,
  ConfirmSignInUseCaseInterface,
  ConfirmSignInUseCaseOutputError,
  ConfirmSignInUseCaseOutputSuccess,
} from './confirm-signin-use-case.interface'

export class ApiConfirmSignInUseCase implements ConfirmSignInUseCaseInterface {
  constructor(
    private readonly url: string,
    private readonly httpClient: HttpClient
  ) {}

  execute = async (
    input: ConfirmSignInUseCaseInput
  ): Promise<Either<ConfirmSignInUseCaseOutputError, ConfirmSignInUseCaseOutputSuccess>> => {
    const response = await this.httpClient.request<
      ApiSuccess<ConfirmSignInUseCaseOutputSuccess>,
      ApiError<ConfirmSignInUseCaseOutputError>
    >({
      url: this.url,
      method: 'post',
      body: input,
    })

    return handleApiResponse(response)
  }
}
