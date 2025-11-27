import { Either, left, right } from '@backend/shared/contracts'
import { AlreadyExistsError, ListOfEntities, NotFoundError } from '@backend/shared/errors'
import {
  ActivatedStatusFilter,
  ActivatedStatusFilterTypes,
  Uuid,
} from '@backend/shared/value-objects'

import { PsychologistsRepositoryInterface } from '../../contracts/database/repositories'

export type DeletePsychologistUseCaseInput = {
  psychologistId: Uuid
}

export namespace DeletePsychologistUseCaseOutput {
  export type Error = AlreadyExistsError | NotFoundError
  export type Success = void
}

export class DeletePsychologistUseCase {
  constructor(private psychologistsRepository: PsychologistsRepositoryInterface) {}

  async execute(
    input: DeletePsychologistUseCaseInput
  ): Promise<
    Either<DeletePsychologistUseCaseOutput.Error, DeletePsychologistUseCaseOutput.Success>
  > {
    const psychologist = await this.psychologistsRepository.findFirst({
      filter: {
        id: input.psychologistId,
      },
      activatedStatusFilter: ActivatedStatusFilter.create(ActivatedStatusFilterTypes.ONLY_ACTIVATED)
        .value as ActivatedStatusFilter,
    })
    if (!psychologist) return left(new NotFoundError(ListOfEntities.PSYCHOLOGIST))

    psychologist.delete()

    await this.psychologistsRepository.save(psychologist)

    return right(undefined)
  }
}
