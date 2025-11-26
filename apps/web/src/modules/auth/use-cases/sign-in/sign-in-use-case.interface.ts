import { Either } from '@shared/contracts'

export type SignInUseCaseInput = {
  cpf: string
  password: string
}

export type SignInUseCaseOutputSuccess = {
  id: string
  phone: string
}

export type SignInUseCaseOutputError = Error

export interface SignInUseCaseInterface {
  execute(
    input: SignInUseCaseInput
  ): Promise<Either<SignInUseCaseOutputError, SignInUseCaseOutputSuccess>>
}
