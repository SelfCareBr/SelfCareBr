import { RefreshTokenServiceInterface } from '@frontend/common/decorators'
import { HttpClient } from '@frontend/common/protocols'
import { AccountTokenSchema, ApiError, ApiSuccess } from '@frontend/common/types'
import { handleApiResponse } from '@frontend/common/utils'

import { Either } from '@shared/contracts'

export type RefreshAccountTokenUseCaseOutputSuccess = AccountTokenSchema

export type RefreshAccountTokenUseCaseOutputError = Error

export class ApiRefreshAccountTokenService implements RefreshTokenServiceInterface {
  constructor(
    private readonly url: string,
    private readonly httpClient: HttpClient
  ) {}

  public execute = async (
    refreshToken: string
  ): Promise<
    Either<RefreshAccountTokenUseCaseOutputError, RefreshAccountTokenUseCaseOutputSuccess>
  > => {
    const response = await this.httpClient.request<
      ApiSuccess<RefreshAccountTokenUseCaseOutputSuccess>,
      ApiError<RefreshAccountTokenUseCaseOutputError>
    >({
      url: this.url,
      method: 'post',
      body: {
        refreshToken,
      },
    })

    return handleApiResponse(response)
  }
}
