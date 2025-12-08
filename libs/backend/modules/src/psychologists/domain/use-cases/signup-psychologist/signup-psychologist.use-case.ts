import { appConfig } from '@backend/shared/config'
import { Either, left, right } from '@backend/shared/contracts'
import {
  AlreadyExistsEntityTypes,
  AlreadyExistsError,
  AlreadyExistsFieldTypes,
} from '@backend/shared/errors'
import {
  HashProviderInterface,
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
  FilePath,
  ImageName,
  ImageRotation,
  Password,
  PersonName,
  Phone,
  Specialty,
  Currency as CurrencyVo,
} from '@backend/shared/value-objects'

import { WalletsRepositoryInterface, Wallet } from '../../../../wallets/domain'
import { PsychologistsRepositoryInterface } from '../../contracts/database/repositories'
import { Psychologist } from '../../entities'

type Input = {
  name: PersonName
  crp: Crp
  phone: Phone
  email: Email | null
  bio: Description | null
  specialties: Specialty[]
  pricePerSession: Currency
  avatarFile: ImageName | null
  avatarRotation: ImageRotation | null
  password: Password
}

export namespace SignupPsychologistUseCaseOutput {
  export type Error = AlreadyExistsError
  export type Success = { psychologistId: string }
}

export class SignupPsychologistUseCase {
  constructor(
    private psychologistsRepository: PsychologistsRepositoryInterface,
    private walletsRepository: WalletsRepositoryInterface,
    private hashProvider: HashProviderInterface,
    private storageProvider: StorageProviderInterface,
    private imageManipulationProvider: ImageManipulationProviderInterface
  ) {}

  async execute(
    input: Input
  ): Promise<
    Either<SignupPsychologistUseCaseOutput.Error, SignupPsychologistUseCaseOutput.Success>
  > {
    const psychologistAlreadyExists = await this.psychologistsRepository.findFirst({
      filter: {
        crp: input.crp,
        phone: input.phone,
        email: input.email ? input.email : undefined,
      },
      activatedStatusFilter: ActivatedStatusFilter.create(ActivatedStatusFilterTypes.ONLY_ACTIVATED)
        .value as ActivatedStatusFilter,
    })

    if (psychologistAlreadyExists)
      return left(
        new AlreadyExistsError({
          entity: AlreadyExistsEntityTypes.PSYCHOLOGIST,
          field:
            psychologistAlreadyExists.crp === input.crp.value
              ? AlreadyExistsFieldTypes.CRP
              : psychologistAlreadyExists.phone === input.phone.value
                ? AlreadyExistsFieldTypes.PHONE
                : AlreadyExistsFieldTypes.EMAIL,
        })
      )

    let convertedFileNameOrNull = null
    if (input.avatarFile) {
      const folderOrError = FilePath.create(appConfig.storage.folders.psychologists.avatar)
      if (folderOrError.isLeft()) return left(folderOrError.value)

      const convertedFilename = await this.imageManipulationProvider.convertToJpeg(input.avatarFile)

      await this.imageManipulationProvider.resize({
        filename: convertedFilename,
        width: appConfig.storage.avatar.width,
        height: appConfig.storage.avatar.height,
      })

      if (input.avatarRotation?.value !== 0) {
        await this.imageManipulationProvider.rotate({
          filename: convertedFilename,
          rotation: input.avatarRotation?.value ?? 0,
        })
      }

      await this.storageProvider.save(convertedFilename, folderOrError.value)

      convertedFileNameOrNull = convertedFilename
    }

    const hashedPassword = await this.hashProvider.generateHash(input.password.value)
    const passwordProps = Password.create(hashedPassword).value as Password

    const wallet = Wallet.create({
      props: {
        balance: CurrencyVo.create(0).value as CurrencyVo,
      },
      id: null,
      createdAt: null,
      updatedAt: null,
    })
    await this.walletsRepository.save(wallet)

    const psychologist = Psychologist.create({
      props: {
        name: input.name,
        email: input.email,
        phone: input.phone,
        password: passwordProps,
        crp: input.crp,
        bio: input.bio,
        specialties: input.specialties,
        pricePerSession: input.pricePerSession,
        availabilities: [],
        avatar: convertedFileNameOrNull,
        refreshToken: null,
        deletedAt: null,
        walletId: wallet.id,
      },
      id: null,
      createdAt: null,
      updatedAt: null,
    })

    await this.psychologistsRepository.save(psychologist)

    return right({
      psychologistId: psychologist.id.value,
    })
  }
}
