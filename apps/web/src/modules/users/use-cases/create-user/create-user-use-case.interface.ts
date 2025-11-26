import { UnexpectedError } from '@frontend/common/errors'

import { Either } from '@shared/contracts'

export type CreateUserUseCaseInput = {
  id?: string
  name: string
  cpf: string
  phone: string
  email: string | null
  avatarFile?: File | string | null
  avatarRotation?: number | null
  createdAt?: string
  createdByUser?: {
    id: string
    name: string
  }
}

export type CreateUserUseCaseOutputSuccess = { userId: string }
export type CreateUserUseCaseOutputError = UnexpectedError

export interface CreateUserUseCaseInterface {
  execute(
    input: CreateUserUseCaseInput
  ): Promise<Either<CreateUserUseCaseOutputError, CreateUserUseCaseOutputSuccess>>
}
