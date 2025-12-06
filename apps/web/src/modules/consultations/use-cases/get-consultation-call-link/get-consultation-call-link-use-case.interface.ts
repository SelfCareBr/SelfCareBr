import { UnexpectedError } from '@frontend/common/utils'

import { Either } from '@shared/contracts'

export type GetConsultationCallLinkUseCaseInput = {
  consultationId: string
}

export type GetConsultationCallLinkUseCaseSuccess = {
  meetingUrl: string
  roomName: string
}

export type GetConsultationCallLinkUseCaseError = UnexpectedError

export interface GetConsultationCallLinkUseCaseInterface {
  execute(
    input: GetConsultationCallLinkUseCaseInput
  ): Promise<Either<GetConsultationCallLinkUseCaseError, GetConsultationCallLinkUseCaseSuccess>>
}
