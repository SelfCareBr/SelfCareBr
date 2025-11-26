import {
  Controller,
  HttpRequest,
  HttpResponse,
  badRequest,
  ok,
  unprocessableEntity,
} from '@backend/shared/application'
import { Uuid, ValueObjectValueInvalidError } from '@backend/shared/value-objects'

import { DeleteUserUseCaseOutput, DeleteUserUseCase } from '../../../domain/use-cases/delete-user'

type DeleteUserControllerError = ValueObjectValueInvalidError

type DeleteUserModel =
  | DeleteUserControllerError
  | DeleteUserUseCaseOutput.Error
  | DeleteUserUseCaseOutput.Success

export class DeleteUserController implements Controller {
  constructor(private updateUserUseCase: DeleteUserUseCase) {}

  async handle(httpRequest: HttpRequest): Promise<HttpResponse<DeleteUserModel>> {
    const userId = httpRequest?.params?.userId

    const userIdOrError = Uuid.create(userId)

    if (userIdOrError.isLeft()) return unprocessableEntity(userIdOrError.value)

    const result = await this.updateUserUseCase.execute({
      userId: userIdOrError.value,
    })

    if (result.isLeft()) return badRequest(result.value)

    return ok(result.value)
  }
}
