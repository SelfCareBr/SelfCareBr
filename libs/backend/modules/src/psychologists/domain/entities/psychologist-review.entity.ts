import { CreatedAt, Description, Rating, UpdatedAt, Uuid } from '@backend/shared/value-objects'
import * as crypto from 'node:crypto'

type PsychologistReviewProps = {
  psychologistId: Uuid
  userId: Uuid
  rating: Rating
  comment: Description | null
}

type PsychologistReviewCreateInput = {
  props: PsychologistReviewProps
  id: Uuid | null
  createdAt: CreatedAt | null
  updatedAt: UpdatedAt | null
}

export class PsychologistReview {
  private constructor(
    private _props: PsychologistReviewProps,
    private _meta: {
      id: Uuid
      createdAt: CreatedAt
      updatedAt: UpdatedAt
    }
  ) {}

  static create(input: PsychologistReviewCreateInput) {
    const id = input.id ?? (Uuid.create(crypto.randomUUID()).value as Uuid)
    const createdAt = input.createdAt ?? (CreatedAt.create(new Date()).value as CreatedAt)
    const updatedAt = input.updatedAt ?? (UpdatedAt.create(new Date()).value as UpdatedAt)

    return new PsychologistReview(input.props, { id, createdAt, updatedAt })
  }

  get id() {
    return this._meta.id
  }

  get psychologistId() {
    return this._props.psychologistId.value
  }

  get userId() {
    return this._props.userId.value
  }

  get rating() {
    return this._props.rating.value
  }

  get comment() {
    return this._props.comment?.value ?? null
  }

  get createdAt() {
    return this._meta.createdAt
  }

  get updatedAt() {
    return this._meta.updatedAt
  }

  update(rating: Rating, comment: Description | null) {
    this._props.rating = rating
    this._props.comment = comment
    this._meta.updatedAt = UpdatedAt.create(new Date()).value as UpdatedAt
  }
}
