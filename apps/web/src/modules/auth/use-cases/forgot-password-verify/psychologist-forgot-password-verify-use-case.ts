import { HttpClient } from '@frontend/common/protocols'
import { ApiError, ApiSuccess } from '@frontend/common/types'
import { handleApiResponse } from '@frontend/common/utils'

import { Either } from '@shared/contracts'

type Input = { crp: string }
type OutputSuccess = { phone: string }
type OutputError = Error

export class ApiPsychologistForgotPasswordVerifyUseCase {
  constructor(
    private readonly url: string,
    private readonly httpClient: HttpClient
  ) {}

  execute = async (input: Input): Promise<Either<OutputError, OutputSuccess>> => {
    const response = await this.httpClient.request<
      ApiSuccess<OutputSuccess>,
      ApiError<OutputError>
    >({
      url: this.url,
      method: 'post',
      body: { crp: input.crp },
    })

    return handleApiResponse(response)
  }
}
