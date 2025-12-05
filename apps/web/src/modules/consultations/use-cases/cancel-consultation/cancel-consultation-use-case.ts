import { HttpClient } from '@frontend/common/protocols'
import { ApiError, ApiSuccess } from '@frontend/common/types'
import { handleApiResponse } from '@frontend/common/utils'

import { Either } from '@shared/contracts'

import {
  CancelConsultationUseCaseError,
  CancelConsultationUseCaseInput,
  CancelConsultationUseCaseInterface,
  CancelConsultationUseCaseSuccess,
} from './cancel-consultation-use-case.interface'

export class ApiCancelConsultationUseCase implements CancelConsultationUseCaseInterface {
  constructor(
    private readonly url: string,
    private readonly httpClient: HttpClient
  ) {}

  execute = async (
    input: CancelConsultationUseCaseInput
  ): Promise<Either<CancelConsultationUseCaseError, CancelConsultationUseCaseSuccess>> => {
    const response = await this.httpClient.request<
      ApiSuccess<CancelConsultationUseCaseSuccess>,
      ApiError<CancelConsultationUseCaseError>
    >({
      url: `${this.url}/${input.consultationId}/cancel`,
      method: 'patch',
    })

    return handleApiResponse(response)
  }
}
