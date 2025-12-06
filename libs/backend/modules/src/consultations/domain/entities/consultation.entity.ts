import { AggregateRoot, EntityConstructor } from '@backend/shared/entity'
import {
  ConsultationStatus,
  ConsultationStatusTypes,
  DeletedAt,
  ScheduledAt,
  Uuid,
} from '@backend/shared/value-objects'

export type ConsultationProps = {
  userId: Uuid
  psychologistId: Uuid
  scheduledAt: ScheduledAt
  status: ConsultationStatus
  deletedAt: DeletedAt | null
}

export type ConsultationPresentation = {
  id: string
  userId: string
  psychologistId: string
  scheduledAt: string
  status: ConsultationStatusTypes
  createdAt: string
  updatedAt: string
  deletedAt: string | null
}

export class Consultation extends AggregateRoot<ConsultationProps> {
  private constructor({ props, id, createdAt, updatedAt }: EntityConstructor<ConsultationProps>) {
    super({ props, id, createdAt, updatedAt })
  }

  get userId() {
    return this.props.userId.value
  }

  get psychologistId() {
    return this.props.psychologistId.value
  }

  get scheduledAt() {
    return this.props.scheduledAt.value
  }

  get status() {
    return this.props.status.value as ConsultationStatusTypes
  }

  get deletedAt() {
    return this.props.deletedAt?.value ?? null
  }

  updateStatus(newStatus: ConsultationStatus) {
    this.props.status = newStatus
    this.updated()
  }

  cancel(deletedAt: DeletedAt) {
    this.props.deletedAt = deletedAt
    this.updated()
  }

  toPresentation(): ConsultationPresentation {
    return {
      id: this.id.value,
      userId: this.userId,
      psychologistId: this.psychologistId,
      scheduledAt: this.scheduledAt.toISOString(),
      status: this.status,
      createdAt: this.createdAt.value.toISOString(),
      updatedAt: this.updatedAt.value.toISOString(),
      deletedAt: this.deletedAt?.toISOString() ?? null,
    }
  }

  public static create({
    props,
    id,
    createdAt,
    updatedAt,
  }: EntityConstructor<ConsultationProps>): Consultation {
    const consultation = new Consultation({
      props: {
        userId: props.userId,
        psychologistId: props.psychologistId,
        scheduledAt: props.scheduledAt,
        status: props.status,
        deletedAt: props.deletedAt,
      },
      id,
      createdAt,
      updatedAt,
    })

    return consultation
  }
}
