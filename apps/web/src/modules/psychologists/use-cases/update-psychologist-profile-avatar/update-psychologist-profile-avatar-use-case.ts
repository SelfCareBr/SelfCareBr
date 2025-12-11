import { HttpClient } from '@frontend/common/protocols'
import { ApiError, ApiSuccess } from '@frontend/common/types'
import { handleApiResponse } from '@frontend/common/utils'

import { Either } from '@shared/contracts'

import {
  UpdatePsychologistProfileAvatarUseCaseInput,
  UpdatePsychologistProfileAvatarUseCaseInterface,
  UpdatePsychologistProfileAvatarUseCaseOutputError,
  UpdatePsychologistProfileAvatarUseCaseOutputSuccess,
} from './update-psychologist-profile-avatar-use-case.interface'

export class ApiUpdatePsychologistProfileAvatarUseCase
  implements UpdatePsychologistProfileAvatarUseCaseInterface
{
  constructor(
    private readonly url: string,
    private readonly httpClient: HttpClient
  ) {}

  execute = async ({
    avatar,
  }: UpdatePsychologistProfileAvatarUseCaseInput): Promise<
    Either<
      UpdatePsychologistProfileAvatarUseCaseOutputError,
      UpdatePsychologistProfileAvatarUseCaseOutputSuccess
    >
  > => {
    const response = await this.httpClient.request<
      ApiSuccess<UpdatePsychologistProfileAvatarUseCaseOutputSuccess>,
      ApiError<UpdatePsychologistProfileAvatarUseCaseOutputError>
    >({
      method: 'patch',
      url: this.url,
      body: this.getInputFormData({ avatar }),
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    })

    return handleApiResponse<
      UpdatePsychologistProfileAvatarUseCaseOutputSuccess,
      UpdatePsychologistProfileAvatarUseCaseOutputError
    >(response)
  }

  private getInputFormData({ avatar }: Partial<UpdatePsychologistProfileAvatarUseCaseInput>) {
    const formData = new FormData()

    formData.append('avatar', avatar ?? '')

    return formData
  }
}
