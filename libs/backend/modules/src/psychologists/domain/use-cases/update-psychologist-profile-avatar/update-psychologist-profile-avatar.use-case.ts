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

import { PsychologistsRepositoryInterface } from '../../contracts/database/repositories'

type Input = {
  psychologistId: Uuid
  avatar: ImageName
}

export namespace UpdatePsychologistProfileAvatarUseCaseOutput {
  export type Error = NotFoundError | ValueObjectValueInvalidError
  export type Success = {
    avatar: string | null
  }
}

export class UpdatePsychologistProfileAvatarUseCase {
  constructor(
    private psychologistsRepository: PsychologistsRepositoryInterface,
    private storageProvider: StorageProviderInterface,
    private imageManipulationProvider: ImageManipulationProviderInterface
  ) {}

  async execute({
    psychologistId,
    avatar,
  }: Input): Promise<
    Either<
      UpdatePsychologistProfileAvatarUseCaseOutput.Error,
      UpdatePsychologistProfileAvatarUseCaseOutput.Success
    >
  > {
    const psychologist = await this.psychologistsRepository.findFirst({
      filter: { id: psychologistId },
      activatedStatusFilter: ActivatedStatusFilter.create(ActivatedStatusFilterTypes.ONLY_ACTIVATED)
        .value as ActivatedStatusFilter,
    })
    if (!psychologist) return left(new NotFoundError(ListOfEntities.PSYCHOLOGIST))

    const folderOrError = FilePath.create(appConfig.storage.folders.psychologists.avatar)
    if (folderOrError.isLeft()) return left(folderOrError.value)

    if (psychologist.props.avatar)
      await this.storageProvider.delete(psychologist.props.avatar, folderOrError.value)

    const convertedFilename = await this.imageManipulationProvider.convertToJpeg(avatar)

    await this.imageManipulationProvider.resize({
      filename: convertedFilename,
      width: appConfig.storage.avatar.width,
      height: appConfig.storage.avatar.height,
    })

    await this.storageProvider.save(convertedFilename, folderOrError.value)

    psychologist.updateAvatar(convertedFilename)
    await this.psychologistsRepository.save(psychologist)

    const avatarSignedUrl = await this.storageProvider.read(convertedFilename, folderOrError.value)

    return right({ avatar: avatarSignedUrl })
  }
}
