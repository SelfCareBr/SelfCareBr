import { Either } from '@shared/contracts'

export type SignUpPsychologistUseCaseInput = {
  name: string
  crp: string
  phone: string
  email?: string | null
  bio?: string | null
  specialties?: string[]
  pricePerSession: number
  password: string
  avatarFile?: File | null
  avatarRotation?: number | null
}

export type SignUpPsychologistUseCaseOutputSuccess = {
  psychologistId: string
}

export type SignUpPsychologistUseCaseOutputError = Error

export interface SignUpPsychologistUseCaseInterface {
  execute(
    input: SignUpPsychologistUseCaseInput
  ): Promise<Either<SignUpPsychologistUseCaseOutputError, SignUpPsychologistUseCaseOutputSuccess>>
}
