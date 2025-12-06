import {
  Controller,
  HttpRequest,
  HttpResponse,
  badRequest,
  ok,
  unprocessableEntity,
} from '@backend/shared/application'
import { Uuid, ValueObjectValueInvalidError } from '@backend/shared/value-objects'

import {
  RequestWithdrawUseCase,
  RequestWithdrawUseCaseOutput,
} from '../../../domain/use-cases/request-withdraw/request-withdraw.use-case'

type ActorType = 'user' | 'psychologist'

type RequestWithdrawModel =
  | ValueObjectValueInvalidError
  | RequestWithdrawUseCaseOutput.Error
  | RequestWithdrawUseCaseOutput.Success

export class RequestWithdrawController implements Controller {
  constructor(
    private requestWithdrawUseCase: RequestWithdrawUseCase,
    private actorType: ActorType
  ) {}

  async handle(httpRequest: HttpRequest): Promise<HttpResponse<RequestWithdrawModel>> {
    const { amount } = httpRequest.body ?? {}
    const actorId = httpRequest.user?.id as Uuid

    const parsedAmount = Number(amount)
    if (!Number.isFinite(parsedAmount)) {
      return unprocessableEntity(new ValueObjectValueInvalidError(amount, 'Amount'))
    }

    const result = await this.requestWithdrawUseCase.execute({
      actorId,
      actorType: this.actorType,
      amount: parsedAmount,
    })

    if (result.isLeft()) return badRequest(result.value)

    return ok(result.value)
  }
}
