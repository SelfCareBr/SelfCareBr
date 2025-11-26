import { HttpClient } from '@frontend/common/protocols'
import { ApiError, ApiSuccess } from '@frontend/common/types'
import { handleApiResponse } from '@frontend/common/utils'

import { Either } from '@shared/contracts'

import {
  ListUsersUseCaseError,
  ListUsersUseCaseInterface,
  ListUsersUseCaseSuccess,
} from './list-users-use-case.interface'

export class ApiListUsersUseCase implements ListUsersUseCaseInterface {
  constructor(
    private readonly url: string,
    private readonly httpClient: HttpClient
  ) {}

  execute = async (): Promise<Either<ListUsersUseCaseError, ListUsersUseCaseSuccess>> => {
    const response = await this.httpClient.request<
      ApiSuccess<ListUsersUseCaseSuccess>,
      ApiError<ListUsersUseCaseError>
    >({
      url: this.url,
      method: 'get',
    })

    return handleApiResponse(response)
  }
}
