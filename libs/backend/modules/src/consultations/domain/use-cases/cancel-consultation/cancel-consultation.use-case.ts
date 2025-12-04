import { Either, left, right } from '@backend/shared/contracts'
import {
  ConsultationActionNotAllowedError,
  ConsultationStatusInvalidError,
  ListOfEntities,
  NotFoundError,
} from '@backend/shared/errors'
import {
  ConsultationStatus,
  ConsultationStatusTypes,
  DeletedAt,
  Uuid,
} from '@backend/shared/value-objects'

import { ConsultationsRepositoryInterface } from '../../contracts/database/repositories'

type Input = {
  actorId: Uuid
  consultationId: Uuid
}

export namespace CancelConsultationUseCaseOutput {
  export type Error =
    | NotFoundError
    | ConsultationActionNotAllowedError
    | ConsultationStatusInvalidError
  export type Success = {
    consultation: {
      id: string
      userId: string
      psychologistId: string
      scheduledAt: string
      status: ConsultationStatusTypes
      canceledAt: string
    }
  }
}

export class CancelConsultationUseCase {
  constructor(private consultationsRepository: ConsultationsRepositoryInterface) {}

  async execute(
    input: Input
  ): Promise<
    Either<CancelConsultationUseCaseOutput.Error, CancelConsultationUseCaseOutput.Success>
  > {
    const consultation = await this.consultationsRepository.findById(input.consultationId)
    if (!consultation) return left(new NotFoundError(ListOfEntities.CONSULTATION))

    const actorIdValue = input.actorId.value
    const isParticipant =
      consultation.userId === actorIdValue || consultation.psychologistId === actorIdValue

    if (!isParticipant) return left(new ConsultationActionNotAllowedError())

    if (consultation.status !== ConsultationStatusTypes.SCHEDULED)
      return left(new ConsultationStatusInvalidError())

    consultation.updateStatus(
      ConsultationStatus.create(ConsultationStatusTypes.CANCELED).value as ConsultationStatus
    )
    consultation.cancel(DeletedAt.create(new Date()).value as DeletedAt)

    await this.consultationsRepository.save(consultation)

    return right({
      consultation: {
        id: consultation.id.value,
        userId: consultation.userId,
        psychologistId: consultation.psychologistId,
        scheduledAt: consultation.scheduledAt.toISOString(),
        status: consultation.status,
        canceledAt: (consultation.deletedAt as DeletedAt).value.toISOString(),
      },
    })
  }
}
