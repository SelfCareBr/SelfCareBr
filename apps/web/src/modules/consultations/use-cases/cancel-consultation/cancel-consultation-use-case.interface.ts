import { UnexpectedError } from '@frontend/common/utils'

import { Either } from '@shared/contracts'

export type CancelConsultationUseCaseInput = {
  consultationId: string
}

export type CancelConsultationUseCaseSuccess = {
  consultation: {
    id: string
    userId: string
    psychologistId: string
    scheduledAt: string
    status: string
    canceledAt: string
  }
}

export type CancelConsultationUseCaseError = UnexpectedError

export interface CancelConsultationUseCaseInterface {
  execute(
    input: CancelConsultationUseCaseInput
  ): Promise<Either<CancelConsultationUseCaseError, CancelConsultationUseCaseSuccess>>
}
