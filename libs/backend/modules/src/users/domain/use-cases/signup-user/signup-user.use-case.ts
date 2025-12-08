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
  Cpf,
  Email,
  FilePath,
  ImageName,
  ImageRotation,
  PersonName,
  Phone,
  Password,
  Currency,
} from '@backend/shared/value-objects'

import { WalletsRepositoryInterface, Wallet } from '../../../../wallets/domain'
import { UsersRepositoryInterface } from '../../contracts/database/repositories'
import { User } from '../../entities'

type Input = {
  name: PersonName
  cpf: Cpf
  phone: Phone
  email: Email | null
  avatarFile: ImageName | null
  avatarRotation: ImageRotation | null
  password: Password
}

export namespace SignupUserUseCaseOutput {
  export type Error = AlreadyExistsError
  export type Success = { userId: string }
}

export class SignupUserUseCase {
  constructor(
    private usersRepository: UsersRepositoryInterface,
    private walletsRepository: WalletsRepositoryInterface,
    private hashProvider: HashProviderInterface,
    private storageProvider: StorageProviderInterface,
    private imageManipulationProvider: ImageManipulationProviderInterface
  ) {}

  async execute(
    input: Input
  ): Promise<Either<SignupUserUseCaseOutput.Error, SignupUserUseCaseOutput.Success>> {
    const userAlreadyExists = await this.usersRepository.findFirst({
      filter: {
        cpf: input.cpf,
        phone: input.phone,
        email: input.email ? input.email : undefined,
      },
      activatedStatusFilter: ActivatedStatusFilter.create(ActivatedStatusFilterTypes.ONLY_ACTIVATED)
        .value as ActivatedStatusFilter,
    })
    if (userAlreadyExists)
      return left(
        new AlreadyExistsError({
          entity: AlreadyExistsEntityTypes.USER,
          field:
            userAlreadyExists.cpf === input.cpf.value
              ? AlreadyExistsFieldTypes.CPF
              : userAlreadyExists.phone === input.phone.value
                ? AlreadyExistsFieldTypes.PHONE
                : AlreadyExistsFieldTypes.EMAIL,
        })
      )

    let convertedFileNameOrNull = null
    if (input.avatarFile) {
      const folderOrError = FilePath.create(appConfig.storage.folders.users.avatar)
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
        balance: Currency.create(0).value as Currency,
      },
      id: null,
      createdAt: null,
      updatedAt: null,
    })
    await this.walletsRepository.save(wallet)

    const user = User.create({
      props: {
        name: input.name,
        cpf: input.cpf,
        phone: input.phone,
        email: input.email,
        password: passwordProps,
        avatar: convertedFileNameOrNull,
        refreshToken: null,
        deletedAt: null,
        createdByUserId: null,
        walletId: wallet.id,
      },
      id: null,
      createdAt: null,
      updatedAt: null,
    })

    await this.usersRepository.save(user)

    return right({
      userId: user.id.value,
    })
  }
}
