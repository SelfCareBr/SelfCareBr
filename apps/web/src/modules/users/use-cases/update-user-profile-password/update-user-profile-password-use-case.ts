import { HttpClient } from '@frontend/common/protocols'
import { ApiError, ApiSuccess } from '@frontend/common/types'
import { handleApiResponse } from '@frontend/common/utils'

import { Either } from '@shared/contracts'

import {
  UpdateUserProfilePasswordUseCaseInput,
  UpdateUserProfilePasswordUseCaseInterface,
  UpdateUserProfilePasswordUseCaseOutputError,
  UpdateUserProfilePasswordUseCaseOutputSuccess,
} from './update-user-profile-password.use-case.interface'

export class ApiUpdateUserProfilePasswordUseCase
  implements UpdateUserProfilePasswordUseCaseInterface
{
  constructor(
    private readonly url: string,
    private readonly httpClient: HttpClient
  ) {}

  execute = async ({
    password,
  }: UpdateUserProfilePasswordUseCaseInput): Promise<
    Either<
      UpdateUserProfilePasswordUseCaseOutputError,
      UpdateUserProfilePasswordUseCaseOutputSuccess
    >
  > => {
    const response = await this.httpClient.request<
      ApiSuccess<UpdateUserProfilePasswordUseCaseOutputSuccess>,
      ApiError<UpdateUserProfilePasswordUseCaseOutputError>
    >({
      method: 'patch',
      url: this.url,
      body: { password },
    })

    return handleApiResponse(response)
  }
}
