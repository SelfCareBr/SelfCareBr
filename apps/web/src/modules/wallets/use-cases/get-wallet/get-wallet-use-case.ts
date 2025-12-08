import { HttpClient } from '@frontend/common/protocols'
import { ApiError, ApiSuccess } from '@frontend/common/types'
import { handleApiResponse } from '@frontend/common/utils'

import { Either } from '@shared/contracts'

import {
  GetWalletUseCaseError,
  GetWalletUseCaseInterface,
  GetWalletUseCaseSuccess,
} from './get-wallet-use-case.interface'

export class ApiGetWalletUseCase implements GetWalletUseCaseInterface {
  constructor(
    private readonly url: string,
    private readonly httpClient: HttpClient
  ) {}

  async execute(): Promise<Either<GetWalletUseCaseError, GetWalletUseCaseSuccess>> {
    const response = await this.httpClient.request<
      ApiSuccess<GetWalletUseCaseSuccess>,
      ApiError<GetWalletUseCaseError>
    >({
      url: this.url,
      method: 'get',
    })

    return handleApiResponse(response)
  }
}
