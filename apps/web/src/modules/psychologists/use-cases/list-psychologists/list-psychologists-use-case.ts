import { HttpClient } from '@frontend/common/protocols'
import { ApiError, ApiSuccess } from '@frontend/common/types'
import { handleApiResponse } from '@frontend/common/utils'

import { Either } from '@shared/contracts'

import {
  ListPsychologistsUseCaseError,
  ListPsychologistsUseCaseInterface,
  ListPsychologistsUseCaseSuccess,
} from './list-psychologists-use-case.interface'

export class ApiListPsychologistsUseCase implements ListPsychologistsUseCaseInterface {
  constructor(
    private readonly url: string,
    private readonly httpClient: HttpClient
  ) {}

  execute = async (): Promise<
    Either<ListPsychologistsUseCaseError, ListPsychologistsUseCaseSuccess>
  > => {
    const response = await this.httpClient.request<
      ApiSuccess<ListPsychologistsUseCaseSuccess>,
      ApiError<ListPsychologistsUseCaseError>
    >({
      url: this.url,
      method: 'get',
    })

    return handleApiResponse(response)
  }
}
