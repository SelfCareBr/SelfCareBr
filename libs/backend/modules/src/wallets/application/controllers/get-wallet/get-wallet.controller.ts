import {
  Controller,
  HttpRequest,
  HttpResponse,
  badRequest,
  ok,
  unprocessableEntity,
} from '@backend/shared/application'
import { Uuid, ValueObjectValueInvalidError } from '@backend/shared/value-objects'

import { GetWalletUseCase, GetWalletUseCaseOutput } from '../../../domain/use-cases'

type ActorType = 'user' | 'psychologist'

type GetWalletModel =
  | ValueObjectValueInvalidError
  | GetWalletUseCaseOutput.Error
  | GetWalletUseCaseOutput.Success

export class GetWalletController implements Controller {
  constructor(
    private getWalletUseCase: GetWalletUseCase,
    private actorType: ActorType
  ) {}

  async handle(httpRequest: HttpRequest): Promise<HttpResponse<GetWalletModel>> {
    const actorId = httpRequest.user?.id as Uuid

    const actorIdOrError = Uuid.create(actorId?.value ?? actorId)
    if (actorIdOrError.isLeft()) return unprocessableEntity(actorIdOrError.value)

    const result = await this.getWalletUseCase.execute({
      actorId: actorIdOrError.value,
      actorType: this.actorType,
    })

    if (result.isLeft()) return badRequest(result.value)

    return ok(result.value)
  }
}
