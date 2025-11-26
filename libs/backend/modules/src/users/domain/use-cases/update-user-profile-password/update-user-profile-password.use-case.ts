import { Either, left, right } from '@backend/shared/contracts'
import { ListOfEntities, NotFoundError } from '@backend/shared/errors'
import { HashProviderInterface } from '@backend/shared/providers'
import {
  Uuid,
  Password,
  ActivatedStatusFilter,
  ActivatedStatusFilterTypes,
} from '@backend/shared/value-objects'

import { UsersRepositoryInterface } from '../../contracts/database/repositories'
import { User } from '../../entities'

type Input = {
  userId: Uuid
  password: Password
}

export namespace UpdateUserProfilePasswordUseCaseOutput {
  export type Error = NotFoundError
  export type Success = undefined
}

type ChangePassword = {
  password: Password
  databaseUser: User
}

export class UpdateUserProfilePasswordUseCase {
  constructor(
    private usersRepository: UsersRepositoryInterface,
    private hashProvider: HashProviderInterface
  ) {}

  async execute({
    userId,
    password,
  }: Input): Promise<
    Either<
      UpdateUserProfilePasswordUseCaseOutput.Error,
      UpdateUserProfilePasswordUseCaseOutput.Success
    >
  > {
    const databaseUser = await this.usersRepository.findFirst({
      filter: { id: userId },
      activatedStatusFilter: ActivatedStatusFilter.create(ActivatedStatusFilterTypes.ONLY_ACTIVATED)
        .value as ActivatedStatusFilter,
    })
    if (!databaseUser) return left(new NotFoundError(ListOfEntities.USER))

    await this.changePassword({ password, databaseUser })

    return right(undefined)
  }

  private async changePassword({ password, databaseUser }: ChangePassword) {
    const hashedPassword = await this.hashProvider.generateHash(password.value)
    const hashedPasswordOrError = Password.create(hashedPassword)

    databaseUser.updatePassword(hashedPasswordOrError.value as Password)

    await this.usersRepository.save(databaseUser)
  }
}
