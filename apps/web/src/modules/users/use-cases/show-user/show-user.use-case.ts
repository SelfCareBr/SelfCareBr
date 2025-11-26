import { HttpClient } from '@frontend/common/protocols'
import { ApiError, ApiSuccess } from '@frontend/common/types'
import { handleApiResponse } from '@frontend/common/utils'

import { Either } from '@shared/contracts'

import {
  ShowUserUseCaseInput,
  ShowUserUseCaseInterface,
  ShowUserUseCaseOutputError,
  ShowUserUseCaseOutputSuccess,
} from './show-users.use-case.interface'

export class ApiShowUserUseCase implements ShowUserUseCaseInterface {
  constructor(
    private readonly url: string,
    private readonly httpClient: HttpClient
  ) {}

  execute = async (
    params: ShowUserUseCaseInput
  ): Promise<Either<ShowUserUseCaseOutputError, ShowUserUseCaseOutputSuccess>> => {
    const response = await this.httpClient.request<
      ApiSuccess<ShowUserUseCaseOutputSuccess>,
      ApiError<ShowUserUseCaseOutputError>
    >({
      url: this.url,
      method: 'get',
      params,
    })

    return handleApiResponse(response)
  }
}
