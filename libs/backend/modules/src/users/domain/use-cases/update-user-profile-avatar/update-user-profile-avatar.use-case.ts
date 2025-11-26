import { appConfig } from '@backend/shared/config'
import { Either, left, right } from '@backend/shared/contracts'
import { ListOfEntities, NotFoundError } from '@backend/shared/errors'
import {
  ImageManipulationProviderInterface,
  StorageProviderInterface,
} from '@backend/shared/providers'
import {
  ActivatedStatusFilter,
  ActivatedStatusFilterTypes,
  FilePath,
  ImageName,
  Uuid,
  ValueObjectValueInvalidError,
} from '@backend/shared/value-objects'

import { UsersRepositoryInterface } from '../../contracts'

type Input = {
  userId: Uuid
  avatar: ImageName
}

export namespace UpdateUserProfileAvatarUseCaseOutput {
  export type Error = NotFoundError | ValueObjectValueInvalidError
  export type Success = {
    avatar: string | null
  }
}

export class UpdateUserProfileAvatarUseCase {
  constructor(
    private usersRepository: UsersRepositoryInterface,
    private storageProvider: StorageProviderInterface,
    private imageManipulationProvider: ImageManipulationProviderInterface
  ) {}

  async execute({
    userId,
    avatar,
  }: Input): Promise<
    Either<UpdateUserProfileAvatarUseCaseOutput.Error, UpdateUserProfileAvatarUseCaseOutput.Success>
  > {
    const user = await this.usersRepository.findFirst({
      filter: { id: userId },
      activatedStatusFilter: ActivatedStatusFilter.create(ActivatedStatusFilterTypes.ONLY_ACTIVATED)
        .value as ActivatedStatusFilter,
    })
    if (!user) return left(new NotFoundError(ListOfEntities.USER))

    const folderOrError = FilePath.create(appConfig.storage.folders.users.avatar)
    if (folderOrError.isLeft()) return left(folderOrError.value)

    if (user.props.avatar) await this.storageProvider.delete(user.props.avatar, folderOrError.value)

    const convertedFilename = await this.imageManipulationProvider.convertToJpeg(avatar)

    await this.imageManipulationProvider.resize({
      filename: convertedFilename,
      width: appConfig.storage.avatar.width,
      height: appConfig.storage.avatar.height,
    })

    await this.storageProvider.save(convertedFilename, folderOrError.value)

    user.updateAvatar(convertedFilename)
    await this.usersRepository.save(user)

    const avatarSignedUrl = await this.storageProvider.read(convertedFilename, folderOrError.value)

    return right({ avatar: avatarSignedUrl })
  }
}
