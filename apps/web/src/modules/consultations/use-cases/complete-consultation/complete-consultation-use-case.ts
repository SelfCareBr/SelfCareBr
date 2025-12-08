import { HttpClient } from '@frontend/common/protocols'
import { ApiError, ApiSuccess } from '@frontend/common/types'
import { handleApiResponse } from '@frontend/common/utils'

import { Either } from '@shared/contracts'

import {
  CompleteConsultationUseCaseError,
  CompleteConsultationUseCaseInput,
  CompleteConsultationUseCaseInterface,
  CompleteConsultationUseCaseSuccess,
} from './complete-consultation-use-case.interface'

export class ApiCompleteConsultationUseCase implements CompleteConsultationUseCaseInterface {
  constructor(
    private readonly url: string,
    private readonly httpClient: HttpClient
  ) {}

  execute = async (
    input: CompleteConsultationUseCaseInput
  ): Promise<Either<CompleteConsultationUseCaseError, CompleteConsultationUseCaseSuccess>> => {
    const response = await this.httpClient.request<
      ApiSuccess<CompleteConsultationUseCaseSuccess>,
      ApiError<CompleteConsultationUseCaseError>
    >({
      url: `${this.url}/${input.consultationId}/complete`,
      method: 'patch',
    })

    return handleApiResponse(response)
  }
}
