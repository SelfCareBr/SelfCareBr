import { appConfig } from '@backend/shared/config'
import { Either, left, right } from '@backend/shared/contracts'
import {
  AlreadyExistsEntityTypes,
  AlreadyExistsError,
  AlreadyExistsFieldTypes,
  ListOfEntities,
  NotFoundError,
} from '@backend/shared/errors'
import {
  ImageManipulationProviderInterface,
  StorageProviderInterface,
} from '@backend/shared/providers'
import {
  ActivatedStatusFilter,
  ActivatedStatusFilterTypes,
  Crp,
  Currency,
  Description,
  Email,
  ImageName,
  PersonName,
  Phone,
  Specialty,
  Uuid,
} from '@backend/shared/value-objects'

import { PsychologistsRepositoryInterface } from '../../contracts/database/repositories'
import { Psychologist, PsychologistPresentation } from '../../entities'

export type UpdatePsychologistUseCaseInput = {
  psychologistId: Uuid
  name: PersonName
  crp: Crp
  phone: Phone
  email: Email | null
  avatarFile: ImageName | null
  bio: Description | null
  specialties: Specialty[]
  pricePerSession: Currency
}

export namespace UpdatePsychologistUseCaseOutput {
  export type Error = AlreadyExistsError | NotFoundError
  export type Success = PsychologistPresentation
}

export class UpdatePsychologistUseCase {
  constructor(
    private psychologistsRepository: PsychologistsRepositoryInterface,
    private storageProvider: StorageProviderInterface,
    private imageManipulationProvider: ImageManipulationProviderInterface
  ) {}

  async execute(
    input: UpdatePsychologistUseCaseInput
  ): Promise<
    Either<UpdatePsychologistUseCaseOutput.Error, UpdatePsychologistUseCaseOutput.Success>
  > {
    const psychologist = await this.psychologistsRepository.findFirst({
      filter: {
        id: input.psychologistId,
      },
      activatedStatusFilter: ActivatedStatusFilter.create(ActivatedStatusFilterTypes.ONLY_ACTIVATED)
        .value as ActivatedStatusFilter,
    })
    if (!psychologist) return left(new NotFoundError(ListOfEntities.PSYCHOLOGIST))

    const uniquePropsValidation = await this.validateUniqueProps(input, psychologist)

    if (uniquePropsValidation.isLeft()) return left(uniquePropsValidation.value)

    let avatarToDelete: ImageName | null = null
    if (input.avatarFile) {
      if (psychologist.props.avatar) avatarToDelete = Object.assign(psychologist.props.avatar, {})

      const convertedFilename = await this.imageManipulationProvider.convertToJpeg(input.avatarFile)

      await this.imageManipulationProvider.resize({
        filename: convertedFilename,
        width: appConfig.storage.avatar.width,
        height: appConfig.storage.avatar.height,
      })

      await this.storageProvider.save(convertedFilename, psychologist.avatarFolder)

      psychologist.updateAvatar(convertedFilename)
    }

    psychologist.updateName(input.name)
    psychologist.updateEmail(input.email)
    psychologist.updateCrp(input.crp)
    psychologist.updatePhone(input.phone)
    psychologist.updateBio(input.bio)
    psychologist.updateSpecialties(input.specialties)
    psychologist.updatePricePerSession(input.pricePerSession)

    await this.psychologistsRepository.save(psychologist)

    if (avatarToDelete) await this.storageProvider.delete(avatarToDelete, psychologist.avatarFolder)

    const avatarUrl = psychologist.props.avatar
      ? await this.storageProvider.read(psychologist.props.avatar, psychologist.avatarFolder)
      : null

    return right({
      ...psychologist.toPresentation(),
      avatar: avatarUrl,
    })
  }

  private async validateUniqueProps(
    input: UpdatePsychologistUseCaseInput,
    psychologist: Psychologist
  ): Promise<Either<AlreadyExistsError, undefined>> {
    if (input.crp.value !== psychologist.crp) {
      const psychologistWithNewCrp = await this.psychologistsRepository.findFirst({
        filter: {
          crp: input.crp,
        },
        activatedStatusFilter: ActivatedStatusFilter.create(
          ActivatedStatusFilterTypes.ONLY_ACTIVATED
        ).value as ActivatedStatusFilter,
      })

      if (psychologistWithNewCrp)
        return left(
          new AlreadyExistsError({
            entity: AlreadyExistsEntityTypes.PSYCHOLOGIST,
            field: AlreadyExistsFieldTypes.CRP,
          })
        )
    }

    if (input.phone.value !== psychologist.phone) {
      const psychologistWithNewEmail = await this.psychologistsRepository.findFirst({
        filter: {
          phone: input.phone,
        },
        activatedStatusFilter: ActivatedStatusFilter.create(
          ActivatedStatusFilterTypes.ONLY_ACTIVATED
        ).value as ActivatedStatusFilter,
      })

      if (psychologistWithNewEmail)
        return left(
          new AlreadyExistsError({
            entity: AlreadyExistsEntityTypes.PSYCHOLOGIST,
            field: AlreadyExistsFieldTypes.PHONE,
          })
        )
    }

    if (input.email && input.email.value !== psychologist.email) {
      const psychologistWithNewEmail = await this.psychologistsRepository.findFirst({
        filter: {
          email: input.email,
        },
        activatedStatusFilter: ActivatedStatusFilter.create(
          ActivatedStatusFilterTypes.ONLY_ACTIVATED
        ).value as ActivatedStatusFilter,
      })

      if (psychologistWithNewEmail)
        return left(
          new AlreadyExistsError({
            entity: AlreadyExistsEntityTypes.PSYCHOLOGIST,
            field: AlreadyExistsFieldTypes.EMAIL,
          })
        )
    }

    return right(undefined)
  }
}
