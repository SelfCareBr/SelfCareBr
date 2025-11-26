import { Either } from '@shared/contracts'

export type ConfirmSignInUseCaseInput = {
  cpf: string
  confirmationCode: string
}

export type ConfirmSignInUseCaseOutputSuccess = {
  accessToken: string
  refreshToken: string
  user: {
    id: string
    name: string
    avatar: string | null
    cpf: string
    phone: string
    email: string | null
    createdAt: string
  }
}

export type ConfirmSignInUseCaseOutputError = Error

export interface ConfirmSignInUseCaseInterface {
  execute(
    input: ConfirmSignInUseCaseInput
  ): Promise<Either<ConfirmSignInUseCaseOutputError, ConfirmSignInUseCaseOutputSuccess>>
}
