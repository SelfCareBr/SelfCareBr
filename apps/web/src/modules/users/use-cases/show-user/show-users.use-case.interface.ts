import { UnexpectedError } from '@frontend/common/utils'

import { Either } from '@shared/contracts'

import { UserModel } from '../../models/user'

export type ShowUserUseCaseInput = {
  userId: string
}

export type ShowUserUseCaseOutputSuccess = UserModel
export type ShowUserUseCaseOutputError = UnexpectedError

export interface ShowUserUseCaseInterface {
  execute(
    params: ShowUserUseCaseInput
  ): Promise<Either<ShowUserUseCaseOutputError, ShowUserUseCaseOutputSuccess>>
}
