import { HttpClient } from '@frontend/common/protocols'
import { ApiError, ApiSuccess } from '@frontend/common/types'
import { handleApiResponse } from '@frontend/common/utils'

import { Either } from '@shared/contracts'

import {
  GetConsultationCallLinkUseCaseError,
  GetConsultationCallLinkUseCaseInput,
  GetConsultationCallLinkUseCaseInterface,
  GetConsultationCallLinkUseCaseSuccess,
} from './get-consultation-call-link-use-case.interface'

export class ApiGetConsultationCallLinkUseCase implements GetConsultationCallLinkUseCaseInterface {
  constructor(
    private readonly url: string,
    private readonly httpClient: HttpClient
  ) {}

  execute = async (
    input: GetConsultationCallLinkUseCaseInput
  ): Promise<
    Either<GetConsultationCallLinkUseCaseError, GetConsultationCallLinkUseCaseSuccess>
  > => {
    const response = await this.httpClient.request<
      ApiSuccess<GetConsultationCallLinkUseCaseSuccess>,
      ApiError<GetConsultationCallLinkUseCaseError>
    >({
      url: `${this.url}/${input.consultationId}/call-link`,
      method: 'get',
    })

    return handleApiResponse(response)
  }
}
