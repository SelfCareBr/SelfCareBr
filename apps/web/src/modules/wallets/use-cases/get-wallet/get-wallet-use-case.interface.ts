import { UnexpectedError } from '@frontend/common/utils'

import { Either } from '@shared/contracts'

import { WalletModel } from '../../models/wallet'

export type GetWalletUseCaseInput = void

export type GetWalletUseCaseSuccess = {
  wallet: WalletModel
}

export type GetWalletUseCaseError = UnexpectedError

export interface GetWalletUseCaseInterface {
  execute(
    input?: GetWalletUseCaseInput
  ): Promise<Either<GetWalletUseCaseError, GetWalletUseCaseSuccess>>
}
