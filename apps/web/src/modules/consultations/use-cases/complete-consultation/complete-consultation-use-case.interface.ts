import { Either } from '@shared/contracts'

export type CompleteConsultationUseCaseInput = {
  consultationId: string
}

export type CompleteConsultationUseCaseSuccess = {
  consultation: {
    id: string
    userId: string
    psychologistId: string
    scheduledAt: string
    status: string
  }
}

export type CompleteConsultationUseCaseError = {
  message: string
}

export interface CompleteConsultationUseCaseInterface {
  execute(
    input: CompleteConsultationUseCaseInput
  ): Promise<Either<CompleteConsultationUseCaseError, CompleteConsultationUseCaseSuccess>>
}
