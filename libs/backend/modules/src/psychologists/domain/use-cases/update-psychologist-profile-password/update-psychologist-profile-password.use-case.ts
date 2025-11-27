import { Either, left, right } from '@backend/shared/contracts'
import { ListOfEntities, NotFoundError } from '@backend/shared/errors'
import { HashProviderInterface } from '@backend/shared/providers'
import {
  Uuid,
  Password,
  ActivatedStatusFilter,
  ActivatedStatusFilterTypes,
} from '@backend/shared/value-objects'

import { PsychologistsRepositoryInterface } from '../../contracts/database/repositories'
import { Psychologist } from '../../entities'

type Input = {
  psychologistId: Uuid
  password: Password
}

export namespace UpdatePsychologistProfilePasswordUseCaseOutput {
  export type Error = NotFoundError
  export type Success = undefined
}

type ChangePassword = {
  password: Password
  databasePsychologist: Psychologist
}

export class UpdatePsychologistProfilePasswordUseCase {
  constructor(
    private psychologistsRepository: PsychologistsRepositoryInterface,
    private hashProvider: HashProviderInterface
  ) {}

  async execute({
    psychologistId,
    password,
  }: Input): Promise<
    Either<
      UpdatePsychologistProfilePasswordUseCaseOutput.Error,
      UpdatePsychologistProfilePasswordUseCaseOutput.Success
    >
  > {
    const databasePsychologist = await this.psychologistsRepository.findFirst({
      filter: { id: psychologistId },
      activatedStatusFilter: ActivatedStatusFilter.create(ActivatedStatusFilterTypes.ONLY_ACTIVATED)
        .value as ActivatedStatusFilter,
    })
    if (!databasePsychologist) return left(new NotFoundError(ListOfEntities.PSYCHOLOGIST))

    await this.changePassword({ password, databasePsychologist })

    return right(undefined)
  }

  private async changePassword({ password, databasePsychologist }: ChangePassword) {
    const hashedPassword = await this.hashProvider.generateHash(password.value)
    const hashedPasswordOrError = Password.create(hashedPassword)

    databasePsychologist.updatePassword(hashedPasswordOrError.value as Password)

    await this.psychologistsRepository.save(databasePsychologist)
  }
}
