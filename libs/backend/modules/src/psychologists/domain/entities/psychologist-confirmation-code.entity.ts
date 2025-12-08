import { AggregateRoot, EntityConstructor } from '@backend/shared/entity'
import { ConfirmationCode, ExpiresAt, ObjectiveType, Phone } from '@backend/shared/value-objects'

export type PsychologistConfirmationCodePresentation = {
  id: string
  phone: string
  confirmationCode: string
  objectiveType: string
  createdAt: string
  updatedAt: string
  expiresAt: string
}

export type PsychologistConfirmationCodeProps = {
  phone: Phone
  confirmationCode: ConfirmationCode
  objectiveType: ObjectiveType
  expiresAt: ExpiresAt
}

export class PsychologistConfirmationCode extends AggregateRoot<PsychologistConfirmationCodeProps> {
  constructor({
    props,
    id,
    createdAt,
    updatedAt,
  }: EntityConstructor<PsychologistConfirmationCodeProps>) {
    super({ props, id, createdAt, updatedAt })
  }

  toPresentation(): PsychologistConfirmationCodePresentation {
    return {
      id: this.id.value,
      phone: this.phone,
      confirmationCode: this.confirmationCode,
      objectiveType: this.objectiveType,
      createdAt: this.createdAt.value.toISOString(),
      updatedAt: this.updatedAt.value.toISOString(),
      expiresAt: this.expiresAt.toISOString(),
    }
  }

  get isExpired() {
    return this.props.expiresAt.isExpired
  }

  get phone() {
    return this.props.phone.value
  }

  get confirmationCode() {
    return this.props.confirmationCode.value
  }

  get expiresAt() {
    return this.props.expiresAt.value
  }

  get objectiveType() {
    return this.props.objectiveType.value
  }

  public static create({
    props,
    id,
    createdAt,
    updatedAt,
  }: EntityConstructor<PsychologistConfirmationCodeProps>): PsychologistConfirmationCode {
    const psychologistCode = new PsychologistConfirmationCode({
      props: {
        phone: props.phone,
        confirmationCode: props.confirmationCode,
        expiresAt: props.expiresAt,
        objectiveType: props.objectiveType,
      },
      id,
      createdAt,
      updatedAt,
    })

    return psychologistCode
  }
}
