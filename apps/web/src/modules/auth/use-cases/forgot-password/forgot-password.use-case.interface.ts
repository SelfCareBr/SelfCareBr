import { UnexpectedError } from '@frontend/common/utils'

import { Either } from '@shared/contracts'

import type { AccountModel } from '../../models/account.model'

export type ForgotPasswordUseCaseInput = {
  forgotToken: string
  newPassword: string
}

export type ForgotPasswordUseCaseOutputSuccess = AccountModel
export type ForgotPasswordUseCaseOutputError = UnexpectedError

export interface ForgotPasswordUseCaseInterface {
  execute(
    input: ForgotPasswordUseCaseInput
  ): Promise<Either<ForgotPasswordUseCaseOutputError, ForgotPasswordUseCaseOutputSuccess>>
}
