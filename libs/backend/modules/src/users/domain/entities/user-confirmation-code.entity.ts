import { AggregateRoot, EntityConstructor } from '@backend/shared/entity'
import { ConfirmationCode, ExpiresAt, ObjectiveType, Phone } from '@backend/shared/value-objects'

export type UserConfirmationCodePresentation = {
  id: string
  phone: string
  confirmationCode: string
  objectiveType: string
  createdAt: string
  updatedAt: string
  expiresAt: string
}

export type UserConfirmationCodeProps = {
  phone: Phone
  confirmationCode: ConfirmationCode
  objectiveType: ObjectiveType
  expiresAt: ExpiresAt
}

export class UserConfirmationCode extends AggregateRoot<UserConfirmationCodeProps> {
  constructor({ props, id, createdAt, updatedAt }: EntityConstructor<UserConfirmationCodeProps>) {
    super({ props, id, createdAt, updatedAt })
  }

  toPresentation(): UserConfirmationCodePresentation {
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
  }: EntityConstructor<UserConfirmationCodeProps>): UserConfirmationCode {
    const userCode = new UserConfirmationCode({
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

    return userCode
  }
}
