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
  UpdatePsychologistProfileAvatarUseCaseOutput,
  UpdatePsychologistProfileAvatarUseCase,
} from '../../../domain/use-cases/update-psychologist-profile-avatar'

type UpdatePsychologistProfileAvatarControllerError = ValueObjectValueInvalidError

type UpdatePsychologistProfileAvatarModel =
  | UpdatePsychologistProfileAvatarControllerError
  | UpdatePsychologistProfileAvatarUseCaseOutput.Success
  | UpdatePsychologistProfileAvatarUseCaseOutput.Error

export class UpdatePsychologistProfileAvatarController implements Controller {
  constructor(
    private updatePsychologistProfileAvatarUseCase: UpdatePsychologistProfileAvatarUseCase
  ) {}

  async handle(
    httpRequest: HttpRequest
  ): Promise<HttpResponse<UpdatePsychologistProfileAvatarModel>> {
    const psychologistId = httpRequest.user?.id as Uuid
    const avatar = httpRequest.file?.filename as string

    const avatarOrError = ImageName.create(avatar)
    if (avatarOrError.isLeft()) return unprocessableEntity(avatarOrError.value)

    const result = await this.updatePsychologistProfileAvatarUseCase.execute({
      psychologistId,
      avatar: avatarOrError.value,
    })

    if (result.isLeft()) return badRequest(result.value)

    return ok(result.value)
  }
}
