import { UnexpectedError } from '@frontend/common/utils'

import { Either } from '@shared/contracts'

export type UpdatePsychologistProfileAvatarUseCaseInput = {
  avatar?: string | File | null
}

export type UpdatePsychologistProfileAvatarUseCaseOutputSuccess = {
  avatar: string | null
}
export type UpdatePsychologistProfileAvatarUseCaseOutputError = UnexpectedError

export interface UpdatePsychologistProfileAvatarUseCaseInterface {
  execute(
    input: UpdatePsychologistProfileAvatarUseCaseInput
  ): Promise<
    Either<
      UpdatePsychologistProfileAvatarUseCaseOutputError,
      UpdatePsychologistProfileAvatarUseCaseOutputSuccess
    >
  >
}
