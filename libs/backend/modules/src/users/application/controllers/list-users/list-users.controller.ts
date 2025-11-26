import { Controller, HttpResponse, ok } from '@backend/shared/application'

import { ListUsersUseCase, ListUserUseCaseOutput } from '../../../domain'

type ListUsersModel = ListUserUseCaseOutput

export class ListUsersController implements Controller {
  constructor(private listUsersUseCase: ListUsersUseCase) {}

  async handle(): Promise<HttpResponse<ListUsersModel>> {
    const result = await this.listUsersUseCase.execute()

    return ok(result)
  }
}
