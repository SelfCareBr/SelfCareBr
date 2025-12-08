import { HttpClient } from '@frontend/common/protocols'
import { ApiError, ApiSuccess } from '@frontend/common/types'
import { handleApiResponse } from '@frontend/common/utils'

import { Either } from '@shared/contracts'

import {
  UpdateAvailabilitiesError,
  UpdateAvailabilitiesInput,
  UpdateAvailabilitiesSuccess,
  UpdateAvailabilitiesUseCaseInterface,
} from './update-availabilities-use-case.interface'

export class ApiUpdateAvailabilitiesUseCase implements UpdateAvailabilitiesUseCaseInterface {
  constructor(
    private readonly baseUrl: string,
    private readonly httpClient: HttpClient
  ) {}

  execute = async (
    input: UpdateAvailabilitiesInput
  ): Promise<Either<UpdateAvailabilitiesError, UpdateAvailabilitiesSuccess>> => {
    const response = await this.httpClient.request<
      ApiSuccess<UpdateAvailabilitiesSuccess>,
      ApiError<UpdateAvailabilitiesError>
    >({
      url: `${this.baseUrl}/${input.psychologistId}/availabilities`,
      method: 'put',
      body: {
        availabilities: input.availabilities,
      },
    })

    return handleApiResponse(response)
  }
}
