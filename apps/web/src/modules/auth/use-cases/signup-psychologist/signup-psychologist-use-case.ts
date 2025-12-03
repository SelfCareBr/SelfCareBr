import { HttpClient } from '@frontend/common/protocols'
import { ApiError, ApiSuccess } from '@frontend/common/types'
import { handleApiResponse } from '@frontend/common/utils'

import { Either } from '@shared/contracts'

import {
  SignUpPsychologistUseCaseInput,
  SignUpPsychologistUseCaseInterface,
  SignUpPsychologistUseCaseOutputError,
  SignUpPsychologistUseCaseOutputSuccess,
} from './signup-psychologist-use-case.interface'

export class ApiSignUpPsychologistUseCase implements SignUpPsychologistUseCaseInterface {
  constructor(
    private readonly url: string,
    private readonly httpClient: HttpClient
  ) {}

  execute = async ({
    avatarRotation = null,
    avatarFile,
    specialties = [],
    ...input
  }: SignUpPsychologistUseCaseInput): Promise<
    Either<SignUpPsychologistUseCaseOutputError, SignUpPsychologistUseCaseOutputSuccess>
  > => {
    const response = await this.httpClient.request<
      ApiSuccess<SignUpPsychologistUseCaseOutputSuccess>,
      ApiError<SignUpPsychologistUseCaseOutputError>
    >({
      method: 'post',
      url: this.url,
      body: this.getInputFormData({ ...input, avatarFile, specialties }),
      params: avatarRotation !== null ? { rotation: avatarRotation } : undefined,
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    })

    return handleApiResponse<
      SignUpPsychologistUseCaseOutputSuccess,
      SignUpPsychologistUseCaseOutputError
    >(response)
  }

  private getInputFormData(
    input: Omit<SignUpPsychologistUseCaseInput, 'avatarRotation'> & { specialties: string[] }
  ) {
    const formData = new FormData()
    formData.append('name', input.name)
    formData.append('crp', input.crp)
    formData.append('phone', input.phone)
    formData.append('email', input.email ?? '')
    formData.append('bio', input.bio ?? '')
    formData.append('pricePerSession', String(input.pricePerSession))
    formData.append('password', input.password)

    if (input.specialties.length > 0) {
      formData.append('specialtiesInput', input.specialties.join(','))
    }

    if (input.avatarFile) {
      formData.append('avatarFile', input.avatarFile)
    }

    return formData
  }
}
