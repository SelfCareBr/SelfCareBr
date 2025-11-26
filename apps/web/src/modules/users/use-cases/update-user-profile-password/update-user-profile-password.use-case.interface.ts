import { UnexpectedError } from '@frontend/common/utils'

import { Either } from '@shared/contracts'

export type UpdateUserProfilePasswordUseCaseInput = {
  password: string
}

export type UpdateUserProfilePasswordUseCaseOutputSuccess = undefined
export type UpdateUserProfilePasswordUseCaseOutputError = UnexpectedError

export interface UpdateUserProfilePasswordUseCaseInterface {
  execute(
    input: UpdateUserProfilePasswordUseCaseInput
  ): Promise<
    Either<
      UpdateUserProfilePasswordUseCaseOutputError,
      UpdateUserProfilePasswordUseCaseOutputSuccess
    >
  >
}
