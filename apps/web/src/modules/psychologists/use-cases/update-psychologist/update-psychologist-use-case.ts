import { HttpClient } from '@frontend/common/protocols'
import { ApiError, ApiSuccess } from '@frontend/common/types'
import { handleApiResponse } from '@frontend/common/utils'

import { Either } from '@shared/contracts'

import {
  UpdatePsychologistUseCaseInput,
  UpdatePsychologistUseCaseInterface,
  UpdatePsychologistUseCaseOutputError,
  UpdatePsychologistUseCaseOutputSuccess,
} from './update-psychologist-use-case.interface'

export class ApiUpdatePsychologistUseCase implements UpdatePsychologistUseCaseInterface {
  constructor(
    private readonly baseUrl: string,
    private readonly httpClient: HttpClient
  ) {}

  execute = async ({
    psychologistId,
    ...input
  }: UpdatePsychologistUseCaseInput): Promise<
    Either<UpdatePsychologistUseCaseOutputError, UpdatePsychologistUseCaseOutputSuccess>
  > => {
    const response = await this.httpClient.request<
      ApiSuccess<UpdatePsychologistUseCaseOutputSuccess>,
      ApiError<UpdatePsychologistUseCaseOutputError>
    >({
      method: 'put',
      url: `${this.baseUrl}/${psychologistId}`,
      body: this.getInputFormData(input),
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    })

    return handleApiResponse<
      UpdatePsychologistUseCaseOutputSuccess,
      UpdatePsychologistUseCaseOutputError
    >(response)
  }

  private getInputFormData(input: Omit<UpdatePsychologistUseCaseInput, 'psychologistId'>) {
    const formData = new FormData()

    formData.append('name', input.name)
    formData.append('crp', input.crp)
    formData.append('phone', input.phone)
    formData.append('email', input.email ?? '')
    formData.append('bio', input.bio ?? '')
    formData.append('pricePerSession', String(input.pricePerSession))

    if (input.specialties.length > 0) {
      formData.append('specialtiesInput', input.specialties.join(','))
    }

    if (input.avatarFile) {
      formData.append('avatarFile', input.avatarFile)
    }

    return formData
  }
}
