import { HttpClient } from '@frontend/common/protocols'
import { ApiError, ApiSuccess } from '@frontend/common/types'
import { handleApiResponse } from '@frontend/common/utils'

import { Either } from '@shared/contracts'

type Input = { confirmationCode: string; crp: string }
type OutputSuccess = string // forgotToken
type OutputError = Error

export class ApiPsychologistForgotPasswordConfirmUseCase {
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
      body: { confirmationCode: input.confirmationCode, crp: input.crp },
    })

    return handleApiResponse(response)
  }
}
