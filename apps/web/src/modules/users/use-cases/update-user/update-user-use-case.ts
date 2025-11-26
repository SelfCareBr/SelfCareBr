import { HttpClient } from '@frontend/common/protocols'
import { ApiError, ApiSuccess } from '@frontend/common/types'
import { handleApiResponse } from '@frontend/common/utils'

import { Either } from '@shared/contracts'

import {
  UpdateUserUseCaseInput,
  UpdateUserUseCaseInterface,
  UpdateUserUseCaseOutputError,
  UpdateUserUseCaseOutputSuccess,
} from './update-user-use-case.interface'

export class ApiUpdateUserUseCase implements UpdateUserUseCaseInterface {
  constructor(
    private readonly url: string,
    private readonly httpClient: HttpClient
  ) {}

  execute = async ({
    userId,
    ...input
  }: UpdateUserUseCaseInput): Promise<
    Either<UpdateUserUseCaseOutputError, UpdateUserUseCaseOutputSuccess>
  > => {
    const response = await this.httpClient.request<
      ApiSuccess<UpdateUserUseCaseOutputSuccess>,
      ApiError<UpdateUserUseCaseOutputError>
    >({
      method: 'put',
      url: this.url,
      params: {
        userId,
      },
      body: this.getInputFormData(input),
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    })

    return handleApiResponse<UpdateUserUseCaseOutputSuccess, UpdateUserUseCaseOutputError>(response)
  }

  private getInputFormData(input: Partial<UpdateUserUseCaseInput>) {
    const formData = new FormData()
    formData.append('name', input.name ?? '')
    formData.append('cpf', input.cpf ?? '')
    formData.append('phone', input.phone ?? '')
    formData.append('email', input.email ?? '')
    formData.append('avatarFile', input.avatarFile ?? '')

    return formData
  }
}
