import {
  HttpRequest,
  HttpResponse,
  unprocessableEntity,
  badRequest,
  Controller,
  ok,
} from '@backend/shared/application'
import { Uuid, ImageName, ValueObjectValueInvalidError } from '@backend/shared/value-objects'

import {
  UpdateUserProfileAvatarUseCaseOutput,
  UpdateUserProfileAvatarUseCase,
} from '../../../domain/use-cases/update-user-profile-avatar'

type UpdateUserProfileAvatarControllerError = ValueObjectValueInvalidError

type UpdateUserProfileAvatarModel =
  | UpdateUserProfileAvatarControllerError
  | UpdateUserProfileAvatarUseCaseOutput.Success
  | UpdateUserProfileAvatarUseCaseOutput.Error

export class UpdateUserProfileAvatarController implements Controller {
  constructor(private updateUserProfileAvatarUseCase: UpdateUserProfileAvatarUseCase) {}

  async handle(httpRequest: HttpRequest): Promise<HttpResponse<UpdateUserProfileAvatarModel>> {
    const userId = httpRequest.user?.id as Uuid
    const avatar = httpRequest.file?.filename as string

    const avatarOrError = ImageName.create(avatar)
    if (avatarOrError.isLeft()) return unprocessableEntity(avatarOrError.value)

    const result = await this.updateUserProfileAvatarUseCase.execute({
      userId,
      avatar: avatarOrError.value,
    })

    if (result.isLeft()) return badRequest(result.value)

    return ok(result.value)
  }
}
