import { HttpClient } from '@frontend/common/protocols'
import { ApiError, ApiSuccess } from '@frontend/common/types'
import { handleApiResponse } from '@frontend/common/utils'

import { Either } from '@shared/contracts'

import {
  RemoveUserUseCaseInput,
  RemoveUserUseCaseInterface,
  RemoveUserUseCaseOutputError,
  RemoveUserUseCaseOutputSuccess,
} from './remove-user-use-case.interface'

export class ApiRemoveUserUseCase implements RemoveUserUseCaseInterface {
  constructor(
    private readonly url: string,
    private readonly httpClient: HttpClient
  ) {}

  execute = async (
    params: RemoveUserUseCaseInput
  ): Promise<Either<RemoveUserUseCaseOutputError, RemoveUserUseCaseOutputSuccess>> => {
    const response = await this.httpClient.request<
      ApiSuccess<RemoveUserUseCaseOutputSuccess>,
      ApiError<RemoveUserUseCaseOutputError>
    >({
      url: this.url,
      method: 'delete',
      params,
    })

    return handleApiResponse(response)
  }
}
