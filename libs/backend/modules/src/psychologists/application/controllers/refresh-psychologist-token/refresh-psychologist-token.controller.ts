import {
  Controller,
  HttpRequest,
  HttpResponse,
  ok,
  unauthorized,
  unprocessableEntity,
} from '@backend/shared/application'
import { Jwt, ValueObjectValueInvalidError } from '@backend/shared/value-objects'

import {
  RefreshPsychologistTokenUseCase,
  RefreshPsychologistTokenUseCaseOutput,
} from '../../../domain'

type RefreshPsychologistTokenControllerError = ValueObjectValueInvalidError

type RefreshPsychologistTokenModel =
  | RefreshPsychologistTokenControllerError
  | RefreshPsychologistTokenUseCaseOutput.Error
  | RefreshPsychologistTokenUseCaseOutput.Success

export class RefreshPsychologistTokenController implements Controller {
  constructor(private refreshTokenPsychologistUseCase: RefreshPsychologistTokenUseCase) {}

  async handle(httpRequest: HttpRequest): Promise<HttpResponse<RefreshPsychologistTokenModel>> {
    const { refreshToken } = httpRequest.body

    const refreshTokenOrError = Jwt.create(refreshToken)
    if (refreshTokenOrError.isLeft()) return unprocessableEntity(refreshTokenOrError.value)

    const result = await this.refreshTokenPsychologistUseCase.execute({
      refreshToken: refreshTokenOrError.value,
    })

    if (result.isLeft()) return unauthorized(result.value)

    return ok(result.value)
  }
}
