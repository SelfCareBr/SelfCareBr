import { Either, left, right } from '@backend/shared/contracts'
import { AlreadyExistsError, ListOfEntities, NotFoundError } from '@backend/shared/errors'
import {
  ActivatedStatusFilter,
  ActivatedStatusFilterTypes,
  Uuid,
} from '@backend/shared/value-objects'

import { UsersRepositoryInterface } from '../../contracts/database/repositories'

export type DeleteUserUseCaseInput = {
  userId: Uuid
}

export namespace DeleteUserUseCaseOutput {
  export type Error = AlreadyExistsError | NotFoundError
  export type Success = void
}

export class DeleteUserUseCase {
  constructor(private usersRepository: UsersRepositoryInterface) {}

  async execute(
    input: DeleteUserUseCaseInput
  ): Promise<Either<DeleteUserUseCaseOutput.Error, DeleteUserUseCaseOutput.Success>> {
    const user = await this.usersRepository.findFirst({
      filter: {
        id: input.userId,
      },
      activatedStatusFilter: ActivatedStatusFilter.create(ActivatedStatusFilterTypes.ONLY_ACTIVATED)
        .value as ActivatedStatusFilter,
    })
    if (!user) return left(new NotFoundError(ListOfEntities.USER))

    user.delete()

    await this.usersRepository.save(user)

    return right(undefined)
  }
}
