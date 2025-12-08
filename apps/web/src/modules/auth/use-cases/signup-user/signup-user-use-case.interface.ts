import { Either } from '@shared/contracts'

export type SignUpUserUseCaseInput = {
  name: string
  cpf: string
  phone: string
  email?: string | null
  password: string
  avatarFile?: File | null
  avatarRotation?: number | null
}

export type SignUpUserUseCaseOutputSuccess = {
  userId: string
}

export type SignUpUserUseCaseOutputError = Error

export interface SignUpUserUseCaseInterface {
  execute(
    input: SignUpUserUseCaseInput
  ): Promise<Either<SignUpUserUseCaseOutputError, SignUpUserUseCaseOutputSuccess>>
}
