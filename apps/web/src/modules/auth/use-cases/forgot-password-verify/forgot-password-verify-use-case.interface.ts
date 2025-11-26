import { UnexpectedError } from '@frontend/common/utils'

import { Either } from '@shared/contracts'

export type ForgotPasswordVerifyUseCaseInput = {
  cpf: string
}

export type ForgotPasswordVerifyUseCaseOutput = {
  phone: string
}

export type ForgotPasswordVerifyUseCaseOutputSuccess = ForgotPasswordVerifyUseCaseOutput
export type ForgotPasswordVerifyUseCaseOutputError = UnexpectedError

export interface ForgotPasswordVerifyUseCaseInterface {
  execute(
    input: ForgotPasswordVerifyUseCaseInput
  ): Promise<
    Either<ForgotPasswordVerifyUseCaseOutputError, ForgotPasswordVerifyUseCaseOutputSuccess>
  >
}
