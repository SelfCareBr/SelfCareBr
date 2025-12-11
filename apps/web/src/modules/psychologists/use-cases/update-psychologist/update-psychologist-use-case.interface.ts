import { UnexpectedError } from '@frontend/common/errors'

import { Either } from '@shared/contracts'

export type UpdatePsychologistUseCaseInput = {
  psychologistId: string
  name: string
  crp: string
  phone: string
  email: string | null
  bio: string | null
  specialties: string[]
  pricePerSession: number
  avatarFile?: string | File | null
}

export type UpdatePsychologistUseCaseOutputSuccess = undefined
export type UpdatePsychologistUseCaseOutputError = UnexpectedError

export interface UpdatePsychologistUseCaseInterface {
  execute(
    input: UpdatePsychologistUseCaseInput
  ): Promise<Either<UpdatePsychologistUseCaseOutputError, UpdatePsychologistUseCaseOutputSuccess>>
}
