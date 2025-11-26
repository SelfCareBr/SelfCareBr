import {
  Controller,
  HttpRequest,
  HttpResponse,
  badRequest,
  ok,
  unprocessableEntity,
} from '@backend/shared/application'
import { Uuid, Password, ValueObjectValueInvalidError } from '@backend/shared/value-objects'

import {
  UpdateUserProfilePasswordUseCaseOutput,
  UpdateUserProfilePasswordUseCase,
} from '../../../domain/use-cases/update-user-profile-password'

type UpdateUserProfilePasswordControllerError = ValueObjectValueInvalidError

type UpdateUserProfilePasswordModel =
  | UpdateUserProfilePasswordControllerError
  | UpdateUserProfilePasswordUseCaseOutput.Error
  | UpdateUserProfilePasswordUseCaseOutput.Success

export class UpdateUserProfilePasswordController implements Controller {
  constructor(private updateUserProfilePasswordUseCase: UpdateUserProfilePasswordUseCase) {}

  async handle(httpRequest: HttpRequest): Promise<HttpResponse<UpdateUserProfilePasswordModel>> {
    const userId = httpRequest.user?.id as Uuid
    const { password } = httpRequest.body

    const passwordOrError = Password.create(password)
    if (passwordOrError.isLeft()) return unprocessableEntity(passwordOrError.value)

    const result = await this.updateUserProfilePasswordUseCase.execute({
      userId,
      password: passwordOrError.value,
    })

    if (result.isLeft()) return badRequest(result.value)

    return ok(result.value)
  }
}
