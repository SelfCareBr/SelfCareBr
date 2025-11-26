import { UnexpectedError } from '@frontend/common/errors'

import { Either } from '@shared/contracts'

export type RemoveUserUseCaseInput = {
  userId: string
}

export type RemoveUserUseCaseOutputSuccess = undefined
export type RemoveUserUseCaseOutputError = UnexpectedError

export interface RemoveUserUseCaseInterface {
  execute(
    input: RemoveUserUseCaseInput
  ): Promise<Either<RemoveUserUseCaseOutputError, RemoveUserUseCaseOutputSuccess>>
}
