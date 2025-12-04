import { HttpClient } from '@frontend/common/protocols'
import { ApiError, ApiSuccess } from '@frontend/common/types'
import { handleApiResponse } from '@frontend/common/utils'

import { Either } from '@shared/contracts'

import {
  ShowPsychologistUseCaseError,
  ShowPsychologistUseCaseInterface,
  ShowPsychologistUseCaseSuccess,
} from './show-psychologist-use-case.interface'

export class ApiShowPsychologistUseCase implements ShowPsychologistUseCaseInterface {
  constructor(
    private readonly url: string,
    private readonly httpClient: HttpClient
  ) {}

  execute = async (
    id: string
  ): Promise<Either<ShowPsychologistUseCaseError, ShowPsychologistUseCaseSuccess>> => {
    const response = await this.httpClient.request<
      ApiSuccess<ShowPsychologistUseCaseSuccess>,
      ApiError<ShowPsychologistUseCaseError>
    >({
      url: `${this.url}/${id}`,
      method: 'get',
    })

    return handleApiResponse(response)
  }
}
