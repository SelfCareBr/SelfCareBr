import { UnexpectedError } from '@frontend/common/utils'

import { Either } from '@shared/contracts'

export type UpdateAvatarProfileUseCaseInput = {
  userId: string
  avatar?: string | File | null
}

export type UpdateAvatarProfileUseCaseOutputSuccess = undefined
export type UpdateAvatarProfileUseCaseOutputError = UnexpectedError

export interface UpdateAvatarProfileUseCaseInterface {
  execute(
    input: UpdateAvatarProfileUseCaseInput
  ): Promise<Either<UpdateAvatarProfileUseCaseOutputError, UpdateAvatarProfileUseCaseOutputSuccess>>
}
