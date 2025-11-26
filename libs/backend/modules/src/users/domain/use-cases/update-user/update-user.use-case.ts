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
  Cpf,
  Email,
  ImageName,
  PersonName,
  Phone,
  Uuid,
} from '@backend/shared/value-objects'

import { UsersRepositoryInterface } from '../../contracts/database/repositories'
import { User, UserPresentation } from '../../entities'

export type UpdateUserUseCaseInput = {
  userId: Uuid
  name: PersonName
  cpf: Cpf
  phone: Phone
  email: Email | null
  avatarFile: ImageName | null
}

export namespace UpdateUserUseCaseOutput {
  export type Error = AlreadyExistsError | NotFoundError
  export type Success = UserPresentation
}

export class UpdateUserUseCase {
  constructor(
    private usersRepository: UsersRepositoryInterface,
    private storageProvider: StorageProviderInterface,
    private imageManipulationProvider: ImageManipulationProviderInterface
  ) {}

  async execute(
    input: UpdateUserUseCaseInput
  ): Promise<Either<UpdateUserUseCaseOutput.Error, UpdateUserUseCaseOutput.Success>> {
    const user = await this.usersRepository.findFirst({
      filter: {
        id: input.userId,
      },
      activatedStatusFilter: ActivatedStatusFilter.create(ActivatedStatusFilterTypes.ONLY_ACTIVATED)
        .value as ActivatedStatusFilter,
    })
    if (!user) return left(new NotFoundError(ListOfEntities.USER))

    const uniquePropsValidation = await this.validateUniqueProps(input, user)

    if (uniquePropsValidation.isLeft()) return left(uniquePropsValidation.value)

    let avatarToDelete: ImageName | null = null
    if (input.avatarFile) {
      if (user.props.avatar) avatarToDelete = Object.assign(user.props.avatar, {})

      const convertedFilename = await this.imageManipulationProvider.convertToJpeg(input.avatarFile)

      await this.imageManipulationProvider.resize({
        filename: convertedFilename,
        width: appConfig.storage.avatar.width,
        height: appConfig.storage.avatar.height,
      })

      await this.storageProvider.save(convertedFilename, user.avatarFolder)

      user.updateAvatar(convertedFilename)
    }

    user.updateName(input.name)
    user.updateEmail(input.email)
    user.updateCpf(input.cpf)
    user.updatePhone(input.phone)

    await this.usersRepository.save(user)

    if (avatarToDelete) await this.storageProvider.delete(avatarToDelete, user.avatarFolder)

    const avatarUrl = user.props.avatar
      ? await this.storageProvider.read(user.props.avatar, user.avatarFolder)
      : null

    return right({
      ...user.toPresentation(),
      avatar: avatarUrl,
    })
  }

  private async validateUniqueProps(
    input: UpdateUserUseCaseInput,
    user: User
  ): Promise<Either<AlreadyExistsError, undefined>> {
    if (input.cpf.value !== user.cpf) {
      const userWithNewCpf = await this.usersRepository.findFirst({
        filter: {
          cpf: input.cpf,
        },
        activatedStatusFilter: ActivatedStatusFilter.create(
          ActivatedStatusFilterTypes.ONLY_ACTIVATED
        ).value as ActivatedStatusFilter,
      })

      if (userWithNewCpf)
        return left(
          new AlreadyExistsError({
            entity: AlreadyExistsEntityTypes.USER,
            field: AlreadyExistsFieldTypes.CPF,
          })
        )
    }

    if (input.phone.value !== user.phone) {
      const userWithNewEmail = await this.usersRepository.findFirst({
        filter: {
          phone: input.phone,
        },
        activatedStatusFilter: ActivatedStatusFilter.create(
          ActivatedStatusFilterTypes.ONLY_ACTIVATED
        ).value as ActivatedStatusFilter,
      })

      if (userWithNewEmail)
        return left(
          new AlreadyExistsError({
            entity: AlreadyExistsEntityTypes.USER,
            field: AlreadyExistsFieldTypes.PHONE,
          })
        )
    }

    if (input.email && input.email.value !== user.email) {
      const userWithNewEmail = await this.usersRepository.findFirst({
        filter: {
          email: input.email,
        },
        activatedStatusFilter: ActivatedStatusFilter.create(
          ActivatedStatusFilterTypes.ONLY_ACTIVATED
        ).value as ActivatedStatusFilter,
      })

      if (userWithNewEmail)
        return left(
          new AlreadyExistsError({
            entity: AlreadyExistsEntityTypes.USER,
            field: AlreadyExistsFieldTypes.EMAIL,
          })
        )
    }

    return right(undefined)
  }
}
