import { Either } from '@shared/contracts'

export type PsychologistSignInUseCaseInput = {
  crp: string
  password: string
}

export type PsychologistSignInUseCaseOutputSuccess = {
  id: string
  phone: string
}

export type PsychologistSignInUseCaseOutputError = Error

export interface PsychologistSignInUseCaseInterface {
  execute(
    input: PsychologistSignInUseCaseInput
  ): Promise<Either<PsychologistSignInUseCaseOutputError, PsychologistSignInUseCaseOutputSuccess>>
}
