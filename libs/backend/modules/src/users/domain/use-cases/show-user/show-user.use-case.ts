import { Either, left, right } from '@backend/shared/contracts'
import { ListOfEntities, NotFoundError } from '@backend/shared/errors'
import { StorageProviderInterface } from '@backend/shared/providers'
import {
  ActivatedStatusFilter,
  ActivatedStatusFilterTypes,
  Uuid,
} from '@backend/shared/value-objects'

import { ConsultationsRepositoryInterface } from '../../../../consultations/domain/contracts/database/repositories'
import { PsychologistsRepositoryInterface } from '../../../../psychologists/domain/contracts/database/repositories'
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
  consultations: {
    id: string
    psychologist: {
      id: string
      name: string
      avatar: string | null
    }
    scheduledAt: string
    status: string
  }[]
}

export namespace ShowUserUseCaseOutput {
  export type Error = NotFoundError
  export type Success = ShowUser
}

export class ShowUserUseCase {
  constructor(
    private usersRepository: UsersRepositoryInterface,
    private consultationsRepository: ConsultationsRepositoryInterface,
    private psychologistsRepository: PsychologistsRepositoryInterface,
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

    const consultations = await this.consultationsRepository.findManyByUserIncludingCanceled(
      input.id
    )

    let avatarSignedUrl = null
    if (userWithActivatedSubEntities.props.avatar) {
      const avatarFolder = userWithActivatedSubEntities.avatarFolder
      const avatarFileName = userWithActivatedSubEntities.props.avatar

      avatarSignedUrl = await this.storageProvider.read(avatarFileName, avatarFolder)
    }

    const psychologistIds = Array.from(
      new Set(consultations.map((consultation) => consultation.psychologistId))
    )
      .map((id) => Uuid.create(id).value as Uuid)
      .filter(Boolean)

    const psychologists = await this.psychologistsRepository.findMany({
      filter: { ids: psychologistIds },
      activatedStatusFilter: ActivatedStatusFilter.create(ActivatedStatusFilterTypes.BOTH)
        .value as ActivatedStatusFilter,
    })

    const psychologistMap = new Map(
      psychologists.map((psychologist) => [psychologist.id.value, psychologist])
    )

    const psychologistAvatarCache: Record<string, string | null> = {}

    const showUser = {
      id: userWithActivatedSubEntities.id.value,
      name: userWithActivatedSubEntities.name,
      avatar: avatarSignedUrl,
      cpf: userWithActivatedSubEntities.cpf,
      phone: userWithActivatedSubEntities.phone,
      createdAt: userWithActivatedSubEntities.createdAt.value.toISOString(),
      createdByUser,
      consultations: await Promise.all(
        consultations.map(async (consultation) => {
          const psychologist = psychologistMap.get(consultation.psychologistId)

          let psychologistAvatar: string | null = null
          if (psychologist?.props.avatar) {
            if (psychologistAvatarCache[psychologist.id.value] !== undefined) {
              psychologistAvatar = psychologistAvatarCache[psychologist.id.value]
            } else {
              psychologistAvatar = await this.storageProvider.read(
                psychologist.props.avatar,
                psychologist.avatarFolder
              )
              psychologistAvatarCache[psychologist.id.value] = psychologistAvatar
            }
          }

          return {
            id: consultation.id.value,
            psychologist: {
              id: consultation.psychologistId,
              name: psychologist?.name ?? '',
              avatar: psychologistAvatar,
            },
            scheduledAt: consultation.scheduledAt.toISOString(),
            status: consultation.status,
          }
        })
      ),
    }

    return right(showUser)
  }
}
