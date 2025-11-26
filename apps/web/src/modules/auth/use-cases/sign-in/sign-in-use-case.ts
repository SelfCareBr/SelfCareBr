import { HttpClient } from '@frontend/common/protocols'
import { ApiError, ApiSuccess } from '@frontend/common/types'
import { handleApiResponse } from '@frontend/common/utils'

import { Either } from '@shared/contracts'

import {
  SignInUseCaseInput,
  SignInUseCaseInterface,
  SignInUseCaseOutputError,
  SignInUseCaseOutputSuccess,
} from './sign-in-use-case.interface'

export class ApiSignInUseCase implements SignInUseCaseInterface {
  constructor(
    private readonly url: string,
    private readonly httpClient: HttpClient
  ) {}

  execute = async (
    input: SignInUseCaseInput
  ): Promise<Either<SignInUseCaseOutputError, SignInUseCaseOutputSuccess>> => {
    const response = await this.httpClient.request<
      ApiSuccess<SignInUseCaseOutputSuccess>,
      ApiError<SignInUseCaseOutputError>
    >({
      url: this.url,
      method: 'post',
      body: input,
    })

    return handleApiResponse(response)
  }
}
