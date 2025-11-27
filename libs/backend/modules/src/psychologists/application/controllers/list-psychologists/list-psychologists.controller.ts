import { Controller, HttpResponse, ok } from '@backend/shared/application'

import { ListPsychologistsUseCase, ListPsychologistUseCaseOutput } from '../../../domain'

type ListPsychologistsModel = ListPsychologistUseCaseOutput

export class ListPsychologistsController implements Controller {
  constructor(private listPsychologistsUseCase: ListPsychologistsUseCase) {}

  async handle(): Promise<HttpResponse<ListPsychologistsModel>> {
    const result = await this.listPsychologistsUseCase.execute()

    return ok(result)
  }
}
