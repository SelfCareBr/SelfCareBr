import { StorageProviderInterface } from '@backend/shared/providers'
import { ActivatedStatusFilter, ActivatedStatusFilterTypes } from '@backend/shared/value-objects'

import { PsychologistsRepositoryInterface } from '../../contracts/database/repositories'

export type ListPsychologistUseCaseOutput = {
  id: string
  name: string
  avatar: string | null
  crp: string
  bio: string | null
  specialties: string[]
  pricePerSession: number
  createdAt: string
}[]

export class ListPsychologistsUseCase {
  constructor(
    private psychologistsRepository: PsychologistsRepositoryInterface,
    private storageProvider: StorageProviderInterface
  ) {}

  async execute(): Promise<ListPsychologistUseCaseOutput> {
    const psychologists = await this.psychologistsRepository.findMany({
      activatedStatusFilter: ActivatedStatusFilter.create(ActivatedStatusFilterTypes.ONLY_ACTIVATED)
        .value as ActivatedStatusFilter,
    })

    const presented = await Promise.all(
      psychologists.map(async (psychologist) => {
        const avatarUrl = psychologist.props.avatar
          ? await this.storageProvider.read(psychologist.props.avatar, psychologist.avatarFolder)
          : null

        return {
          id: psychologist.id.value,
          name: psychologist.name,
          avatar: avatarUrl,
          createdAt: psychologist.createdAt.value.toISOString(),
          crp: psychologist.crp,
          bio: psychologist.bio,
          specialties: psychologist.specialties,
          pricePerSession: psychologist.pricePerSession,
        }
      })
    )

    return presented
  }
}
