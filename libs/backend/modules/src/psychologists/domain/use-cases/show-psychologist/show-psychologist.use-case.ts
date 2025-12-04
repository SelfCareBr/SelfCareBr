import { Either, left, right } from '@backend/shared/contracts'
import { ListOfEntities, NotFoundError } from '@backend/shared/errors'
import { StorageProviderInterface } from '@backend/shared/providers'
import {
  ActivatedStatusFilter,
  ActivatedStatusFilterTypes,
  Uuid,
} from '@backend/shared/value-objects'

import { ConsultationsRepositoryInterface } from '../../../../consultations/domain/contracts/database/repositories'
import { UsersRepositoryInterface } from '../../../../users/domain/contracts/database/repositories'
import { PsychologistsRepositoryInterface } from '../../contracts/database/repositories'
import { PsychologistAvailabilityPresentation } from '../../entities'

type Input = {
  id: Uuid
}
type ShowPsychologist = {
  id: string
  name: string
  email: string | null
  phone: string
  crp: string
  avatar: string | null
  bio: string | null
  specialties: string[]
  pricePerSession: number
  availabilities: PsychologistAvailabilityPresentation[]
  consultations: {
    id: string
    user: {
      id: string
      name: string
      avatar: string | null
    }
    scheduledAt: string
    status: string
  }[]
  createdAt: string
}

export namespace ShowPsychologistUseCaseOutput {
  export type Error = NotFoundError
  export type Success = ShowPsychologist
}

export class ShowPsychologistUseCase {
  constructor(
    private psychologistsRepository: PsychologistsRepositoryInterface,
    private consultationsRepository: ConsultationsRepositoryInterface,
    private usersRepository: UsersRepositoryInterface,
    private storageProvider: StorageProviderInterface
  ) {}

  async execute(
    input: Input
  ): Promise<Either<ShowPsychologistUseCaseOutput.Error, ShowPsychologistUseCaseOutput.Success>> {
    const psychologist = await this.psychologistsRepository.findFirst({
      filter: { id: input.id },
      activatedStatusFilter: ActivatedStatusFilter.create(ActivatedStatusFilterTypes.ONLY_ACTIVATED)
        .value as ActivatedStatusFilter,
    })
    if (!psychologist) return left(new NotFoundError(ListOfEntities.PSYCHOLOGIST))

    const consultations = await this.consultationsRepository.findManyByPsychologist(input.id)

    let avatarSignedUrl = null
    if (psychologist.props.avatar) {
      const avatarFolder = psychologist.avatarFolder
      const avatarFileName = psychologist.props.avatar

      avatarSignedUrl = await this.storageProvider.read(avatarFileName, avatarFolder)
    }

    const showPsychologist = {
      id: psychologist.id.value,
      name: psychologist.name,
      email: psychologist.email,
      phone: psychologist.phone,
      crp: psychologist.crp,
      avatar: avatarSignedUrl,
      bio: psychologist.bio,
      specialties: psychologist.specialties,
      pricePerSession: psychologist.pricePerSession,
      availabilities: psychologist.availabilities,
      consultations: await Promise.all(
        consultations.map(async (consultation) => {
          const user = await this.usersRepository.findFirst({
            filter: { id: Uuid.create(consultation.userId).value as Uuid },
            activatedStatusFilter: ActivatedStatusFilter.create(ActivatedStatusFilterTypes.BOTH)
              .value as ActivatedStatusFilter,
          })

          let userAvatar: string | null = null
          if (user?.props.avatar) {
            userAvatar = await this.storageProvider.read(user.props.avatar, user.avatarFolder)
          }

          return {
            id: consultation.id.value,
            user: {
              id: consultation.userId,
              name: user?.name ?? '',
              avatar: userAvatar,
            },
            scheduledAt: consultation.scheduledAt.toISOString(),
            status: consultation.status,
          }
        })
      ),
      createdAt: psychologist.createdAt.value.toISOString(),
    }

    return right(showPsychologist)
  }
}
