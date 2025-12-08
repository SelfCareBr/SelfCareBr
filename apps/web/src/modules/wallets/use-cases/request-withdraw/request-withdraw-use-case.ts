import { HttpClient } from '@frontend/common/protocols'
import { ApiError, ApiSuccess } from '@frontend/common/types'
import { handleApiResponse } from '@frontend/common/utils'

import { Either } from '@shared/contracts'

import {
  RequestWithdrawUseCaseError,
  RequestWithdrawUseCaseInput,
  RequestWithdrawUseCaseInterface,
  RequestWithdrawUseCaseSuccess,
} from './request-withdraw-use-case.interface'

export class ApiRequestWithdrawUseCase implements RequestWithdrawUseCaseInterface {
  constructor(
    private readonly url: string,
    private readonly httpClient: HttpClient
  ) {}

  async execute(
    input: RequestWithdrawUseCaseInput
  ): Promise<Either<RequestWithdrawUseCaseError, RequestWithdrawUseCaseSuccess>> {
    const response = await this.httpClient.request<
      ApiSuccess<RequestWithdrawUseCaseSuccess>,
      ApiError<RequestWithdrawUseCaseError>
    >({
      url: this.url,
      method: 'post',
      body: { amount: input.amount },
    })

    return handleApiResponse(response)
  }
}
