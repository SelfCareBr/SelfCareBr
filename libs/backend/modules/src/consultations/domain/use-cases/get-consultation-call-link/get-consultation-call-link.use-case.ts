import { createHash } from 'crypto'

import { appConfig } from '@backend/shared/config'
import { Either, left, right } from '@backend/shared/contracts'
import {
  ConsultationActionNotAllowedError,
  ConsultationStatusInvalidError,
  ListOfEntities,
  NotFoundError,
} from '@backend/shared/errors'
import { ConsultationStatusTypes, Uuid } from '@backend/shared/value-objects'

import { ConsultationsRepositoryInterface } from '../../contracts/database/repositories'
import { Consultation } from '../../entities'

type Input = {
  actorId: Uuid
  consultationId: Uuid
}

export namespace GetConsultationCallLinkUseCaseOutput {
  export type Error =
    | NotFoundError
    | ConsultationActionNotAllowedError
    | ConsultationStatusInvalidError
  export type Success = {
    meetingUrl: string
    roomName: string
  }
}

export class GetConsultationCallLinkUseCase {
  constructor(private consultationsRepository: ConsultationsRepositoryInterface) {}

  async execute(
    input: Input
  ): Promise<
    Either<GetConsultationCallLinkUseCaseOutput.Error, GetConsultationCallLinkUseCaseOutput.Success>
  > {
    const consultation = await this.consultationsRepository.findById(input.consultationId)
    if (!consultation) return left(new NotFoundError(ListOfEntities.CONSULTATION))

    const actorIdValue = input.actorId.value
    const isParticipant =
      consultation.userId === actorIdValue || consultation.psychologistId === actorIdValue
    if (!isParticipant) return left(new ConsultationActionNotAllowedError())

    if (consultation.status !== ConsultationStatusTypes.SCHEDULED)
      return left(new ConsultationStatusInvalidError())

    const thirtyMinutesInMs = 30 * 60 * 1000
    const now = Date.now()
    const scheduledTime = consultation.scheduledAt.getTime()

    if (scheduledTime - now > thirtyMinutesInMs) {
      return left(new ConsultationActionNotAllowedError())
    }

    const link = this.buildJitsiLink(consultation)

    return right({
      meetingUrl: link.meetingUrl,
      roomName: link.roomName,
    })
  }

  private buildJitsiLink(consultation: Consultation) {
    const baseUrl = (appConfig.video.jitsiBaseUrl ?? '').replace(/\/$/, '')
    const roomPrefix = appConfig.video.jitsiRoomPrefix?.trim() ?? ''
    const roomSecret = appConfig.video.jitsiRoomSecret

    const sanitizedId = consultation.id.value.replace(/-/g, '')
    const roomSuffix = roomSecret
      ? createHash('sha256').update(`${sanitizedId}:${roomSecret}`).digest('hex').slice(0, 12)
      : sanitizedId

    const roomName = [roomPrefix, roomSuffix].filter(Boolean).join('-')
    const lobbyOff = '#config.enableLobby=false'

    return {
      roomName,
      meetingUrl: `${baseUrl || 'https://meet.jit.si'}/${roomName}${lobbyOff}`,
    }
  }
}
