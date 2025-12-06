import { UnexpectedError } from '@frontend/common/utils'

import { Either } from '@shared/contracts'

export type RequestWithdrawUseCaseInput = {
  amount: number
}

export type RequestWithdrawUseCaseSuccess = {
  withdraw: {
    id: string
    amount: number
    status: string
  }
}

export type RequestWithdrawUseCaseError = UnexpectedError

export interface RequestWithdrawUseCaseInterface {
  execute(
    input: RequestWithdrawUseCaseInput
  ): Promise<Either<RequestWithdrawUseCaseError, RequestWithdrawUseCaseSuccess>>
}
