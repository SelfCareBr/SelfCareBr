import { HttpClient } from '@frontend/common/protocols'
import { ApiError, ApiSuccess } from '@frontend/common/types'
import { handleApiResponse } from '@frontend/common/utils'

import { Either } from '@shared/contracts'

import {
  SignUpUserUseCaseInput,
  SignUpUserUseCaseInterface,
  SignUpUserUseCaseOutputError,
  SignUpUserUseCaseOutputSuccess,
} from './signup-user-use-case.interface'

export class ApiSignUpUserUseCase implements SignUpUserUseCaseInterface {
  constructor(
    private readonly url: string,
    private readonly httpClient: HttpClient
  ) {}

  execute = async ({
    avatarRotation = null,
    avatarFile,
    ...input
  }: SignUpUserUseCaseInput): Promise<
    Either<SignUpUserUseCaseOutputError, SignUpUserUseCaseOutputSuccess>
  > => {
    const response = await this.httpClient.request<
      ApiSuccess<SignUpUserUseCaseOutputSuccess>,
      ApiError<SignUpUserUseCaseOutputError>
    >({
      method: 'post',
      url: this.url,
      body: this.getInputFormData({ ...input, avatarFile }),
      params: avatarRotation !== null ? { rotation: avatarRotation } : undefined,
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    })

    return handleApiResponse<SignUpUserUseCaseOutputSuccess, SignUpUserUseCaseOutputError>(response)
  }

  private getInputFormData(input: Omit<SignUpUserUseCaseInput, 'avatarRotation'>) {
    const formData = new FormData()
    formData.append('name', input.name)
    formData.append('cpf', input.cpf)
    formData.append('phone', input.phone)
    formData.append('email', input.email ?? '')
    formData.append('password', input.password)

    if (input.avatarFile) {
      formData.append('avatarFile', input.avatarFile)
    }

    return formData
  }
}
