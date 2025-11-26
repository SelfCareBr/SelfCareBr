import { HttpClient } from '@frontend/common/protocols'
import { ApiError, ApiSuccess } from '@frontend/common/types'
import { handleApiResponse } from '@frontend/common/utils'

import { Either } from '@shared/contracts'

import {
  CreateUserUseCaseInput,
  CreateUserUseCaseInterface,
  CreateUserUseCaseOutputError,
  CreateUserUseCaseOutputSuccess,
} from './create-user-use-case.interface'

export class ApiCreateUserUseCase implements CreateUserUseCaseInterface {
  constructor(
    private readonly url: string,
    private readonly httpClient: HttpClient
  ) {}

  execute = async ({
    avatarRotation = null,
    ...input
  }: CreateUserUseCaseInput): Promise<
    Either<CreateUserUseCaseOutputError, CreateUserUseCaseOutputSuccess>
  > => {
    const response = await this.httpClient.request<
      ApiSuccess<CreateUserUseCaseOutputSuccess>,
      ApiError<CreateUserUseCaseOutputError>
    >({
      method: 'post',
      url: this.url,
      body: this.getInputFormData(input),
      params: { avatarRotation },
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    })

    return handleApiResponse<CreateUserUseCaseOutputSuccess, CreateUserUseCaseOutputError>(response)
  }

  private getInputFormData(input: CreateUserUseCaseInput) {
    const formData = new FormData()
    formData.append('name', input.name)
    formData.append('cpf', input.cpf)
    formData.append('phone', input.phone)
    formData.append('email', input.email ?? '')
    formData.append('avatarFile', input.avatarFile ?? '')

    return formData
  }
}
