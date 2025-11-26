import { Either, left, right } from '@backend/shared/contracts'
import { ListOfEntities, NotFoundError } from '@backend/shared/errors'
import { StorageProviderInterface } from '@backend/shared/providers'
import {
  ActivatedStatusFilter,
  ActivatedStatusFilterTypes,
  Uuid,
} from '@backend/shared/value-objects'

import { UsersRepositoryInterface } from '../../contracts/database/repositories'
import { User } from '../../entities'

type Input = {
  id: Uuid
}
type ShowUser = {
  id: string
  name: string
  avatar: string | null
  cpf: string
  phone: string
  createdAt: string
  createdByUser: {
    id: string
    name: string
  } | null
}

export namespace ShowUserUseCaseOutput {
  export type Error = NotFoundError
  export type Success = ShowUser
}

export class ShowUserUseCase {
  constructor(
    private usersRepository: UsersRepositoryInterface,
    private storageProvider: StorageProviderInterface
  ) {}

  async execute(
    input: Input
  ): Promise<Either<ShowUserUseCaseOutput.Error, ShowUserUseCaseOutput.Success>> {
    const user = await this.usersRepository.findFirst({
      filter: { id: input.id },
      activatedStatusFilter: ActivatedStatusFilter.create(ActivatedStatusFilterTypes.ONLY_ACTIVATED)
        .value as ActivatedStatusFilter,
    })
    if (!user) return left(new NotFoundError(ListOfEntities.USER))

    let createdByUser = null
    if (user.props.createdByUserId) {
      const creator = (await this.usersRepository.findFirst({
        filter: { id: user.props.createdByUserId },
        activatedStatusFilter: ActivatedStatusFilter.create(ActivatedStatusFilterTypes.BOTH)
          .value as ActivatedStatusFilter,
      })) as User

      createdByUser = {
        id: creator.id.value,
        name: creator.name,
      }
    }

    const userWithActivatedSubEntities = User.create({
      props: {
        ...user.props,
      },
      id: user.id,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    })

    let avatarSignedUrl = null
    if (userWithActivatedSubEntities.props.avatar) {
      const avatarFolder = userWithActivatedSubEntities.avatarFolder
      const avatarFileName = userWithActivatedSubEntities.props.avatar

      avatarSignedUrl = await this.storageProvider.read(avatarFileName, avatarFolder)
    }

    const showUser = {
      id: userWithActivatedSubEntities.id.value,
      name: userWithActivatedSubEntities.name,
      avatar: avatarSignedUrl,
      cpf: userWithActivatedSubEntities.cpf,
      phone: userWithActivatedSubEntities.phone,
      createdAt: userWithActivatedSubEntities.createdAt.value.toISOString(),
      createdByUser,
    }

    return right(showUser)
  }
}
