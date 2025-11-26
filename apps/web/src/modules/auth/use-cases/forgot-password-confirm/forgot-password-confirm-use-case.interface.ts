import { UnexpectedError } from '@frontend/common/utils'

import { Either } from '@shared/contracts'

export type ForgotPasswordConfirmUseCaseInput = {
  cpf: string
  confirmationCode: string
}

export type ForgotPasswordConfirmUseCaseOutputSuccess = string
export type ForgotPasswordConfirmUseCaseOutputError = UnexpectedError

export interface ForgotPasswordConfirmUseCaseInterface {
  execute(
    input: ForgotPasswordConfirmUseCaseInput
  ): Promise<
    Either<ForgotPasswordConfirmUseCaseOutputError, ForgotPasswordConfirmUseCaseOutputSuccess>
  >
}
