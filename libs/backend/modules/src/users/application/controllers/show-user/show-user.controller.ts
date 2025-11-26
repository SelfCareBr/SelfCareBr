import {
  Controller,
  HttpRequest,
  HttpResponse,
  badRequest,
  ok,
  unprocessableEntity,
} from '@backend/shared/application'
import { Uuid, ValueObjectValueInvalidError } from '@backend/shared/value-objects'

import { ShowUserUseCase, ShowUserUseCaseOutput } from '../../../domain/use-cases/show-user'

type ShowUserControllerError = ValueObjectValueInvalidError

type ShowUserModel =
  | ShowUserControllerError
  | ShowUserUseCaseOutput.Error
  | ShowUserUseCaseOutput.Success

export class ShowUserController implements Controller {
  constructor(private showUserUseCase: ShowUserUseCase) {}

  async handle(httpRequest: HttpRequest): Promise<HttpResponse<ShowUserModel>> {
    const { userId } = httpRequest.params

    const userIdOrError = Uuid.create(userId)

    if (userIdOrError.isLeft()) return unprocessableEntity(userIdOrError.value)

    const result = await this.showUserUseCase.execute({
      id: userIdOrError.value,
    })

    if (result.isLeft()) return badRequest(result.value)

    return ok(result.value)
  }
}
