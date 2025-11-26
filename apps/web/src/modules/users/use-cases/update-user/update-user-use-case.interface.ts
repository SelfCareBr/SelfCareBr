import { UnexpectedError } from '@frontend/common/errors'

import { Either } from '@shared/contracts'

export type UpdateUserUseCaseInput = {
  userId: string
  name: string
  cpf: string
  phone: string
  email: string | null
  avatarFile?: string | File | null
}

export type UpdateUserUseCaseOutputSuccess = undefined
export type UpdateUserUseCaseOutputError = UnexpectedError

export interface UpdateUserUseCaseInterface {
  execute(
    input: UpdateUserUseCaseInput
  ): Promise<Either<UpdateUserUseCaseOutputError, UpdateUserUseCaseOutputSuccess>>
}
