import { Either } from '@shared/contracts'

export type ConfirmPsychologistSignInUseCaseInput = {
  crp: string
  confirmationCode: string
}

export type ConfirmPsychologistSignInUseCaseOutputSuccess = {
  accessToken: string
  refreshToken: string
  psychologist: {
    id: string
    name: string
    avatar: string | null
    crp: string
    phone: string
    email: string | null
    createdAt: string
  }
}

export type ConfirmPsychologistSignInUseCaseOutputError = Error

export interface ConfirmPsychologistSignInUseCaseInterface {
  execute(
    input: ConfirmPsychologistSignInUseCaseInput
  ): Promise<
    Either<
      ConfirmPsychologistSignInUseCaseOutputError,
      ConfirmPsychologistSignInUseCaseOutputSuccess
    >
  >
}
