import { HttpClient } from '@frontend/common/protocols'
import { ApiError, ApiSuccess } from '@frontend/common/types'
import { handleApiResponse } from '@frontend/common/utils'

import { Either } from '@shared/contracts'

import {
  UpdateAvatarProfileUseCaseInput,
  UpdateAvatarProfileUseCaseInterface,
  UpdateAvatarProfileUseCaseOutputError,
  UpdateAvatarProfileUseCaseOutputSuccess,
} from './update-avatar-profile-use-case.interface'

export class ApiUpdateAvatarProfileUseCase implements UpdateAvatarProfileUseCaseInterface {
  constructor(
    private readonly url: string,
    private readonly httpClient: HttpClient
  ) {}

  execute = async ({
    avatar,
  }: UpdateAvatarProfileUseCaseInput): Promise<
    Either<UpdateAvatarProfileUseCaseOutputError, UpdateAvatarProfileUseCaseOutputSuccess>
  > => {
    const response = await this.httpClient.request<
      ApiSuccess<UpdateAvatarProfileUseCaseOutputSuccess>,
      ApiError<UpdateAvatarProfileUseCaseOutputError>
    >({
      method: 'patch',
      url: this.url,
      body: this.getInputFormData({ avatar }),
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    })

    return handleApiResponse<
      UpdateAvatarProfileUseCaseOutputSuccess,
      UpdateAvatarProfileUseCaseOutputError
    >(response)
  }

  private getInputFormData({ avatar }: Partial<UpdateAvatarProfileUseCaseInput>) {
    const formData = new FormData()

    formData.append('avatar', avatar ?? '')

    return formData
  }
}
