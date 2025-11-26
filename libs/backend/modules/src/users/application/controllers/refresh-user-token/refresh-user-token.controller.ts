import {
  Controller,
  HttpRequest,
  HttpResponse,
  ok,
  unauthorized,
  unprocessableEntity,
} from '@backend/shared/application'
import { Jwt, ValueObjectValueInvalidError } from '@backend/shared/value-objects'

import { RefreshUserTokenUseCase, RefreshUserTokenUseCaseOutput } from '../../../domain'

type RefreshUserTokenControllerError = ValueObjectValueInvalidError

type RefreshUserTokenModel =
  | RefreshUserTokenControllerError
  | RefreshUserTokenUseCaseOutput.Error
  | RefreshUserTokenUseCaseOutput.Success

export class RefreshUserTokenController implements Controller {
  constructor(private refreshTokenUserUseCase: RefreshUserTokenUseCase) {}

  async handle(httpRequest: HttpRequest): Promise<HttpResponse<RefreshUserTokenModel>> {
    const { refreshToken } = httpRequest.body

    const refreshTokenOrError = Jwt.create(refreshToken)
    if (refreshTokenOrError.isLeft()) return unprocessableEntity(refreshTokenOrError.value)

    const result = await this.refreshTokenUserUseCase.execute({
      refreshToken: refreshTokenOrError.value,
    })

    if (result.isLeft()) return unauthorized(result.value)

    return ok(result.value)
  }
}
