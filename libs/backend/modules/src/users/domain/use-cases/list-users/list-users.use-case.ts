import { StorageProviderInterface } from '@backend/shared/providers'
import {
  ActivatedStatusFilter,
  ActivatedStatusFilterTypes,
  Uuid,
} from '@backend/shared/value-objects'

import { UsersRepositoryInterface } from '../../contracts/database/repositories'
import { User } from '../../entities'

export type ListUserUseCaseOutput = {
  id: string
  name: string
  avatar: string | null
  cpf: string
  phone: string
  email: string | null
  createdAt: string
  createdByUser: {
    id: string
    name: string
  } | null
}[]

export class ListUsersUseCase {
  constructor(
    private usersRepository: UsersRepositoryInterface,
    private storageProvider: StorageProviderInterface
  ) {}

  async execute(): Promise<ListUserUseCaseOutput> {
    const users = await this.usersRepository.findMany({
      activatedStatusFilter: ActivatedStatusFilter.create(ActivatedStatusFilterTypes.ONLY_ACTIVATED)
        .value as ActivatedStatusFilter,
    })

    const creatorIds = users
      .filter((user) => user.props.createdByUserId)
      .map((user) => user.props.createdByUserId as Uuid)

    const creators = await this.usersRepository.findMany({
      filter: { ids: creatorIds },
      activatedStatusFilter: ActivatedStatusFilter.create(ActivatedStatusFilterTypes.ONLY_ACTIVATED)
        .value as ActivatedStatusFilter,
    })

    const presented = await Promise.all(
      users.map(async (user) => {
        const avatarUrl = user.props.avatar
          ? await this.storageProvider.read(user.props.avatar, user.avatarFolder)
          : null

        let createdByUser = null
        if (user.createdByUserId) {
          const creator = creators.find(
            (creator) => creator.id.value === user.createdByUserId
          ) as User

          createdByUser = {
            id: creator.id.value,
            name: creator.name,
          }
        }

        return {
          id: user.id.value,
          name: user.name,
          avatar: avatarUrl,
          createdAt: user.createdAt.value.toISOString(),
          cpf: user.cpf,
          phone: user.phone,
          email: user.email,
          createdByUser,
        }
      })
    )

    return presented
  }
}
