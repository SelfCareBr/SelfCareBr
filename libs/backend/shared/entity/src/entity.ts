import { CreatedAt, UpdatedAt, Uuid } from '@backend/shared/value-objects'
import * as crypto from 'node:crypto'

export type EntityConstructor<T> = {
  props: T
  id: Uuid | null
  createdAt: CreatedAt | null
  updatedAt: UpdatedAt | null
}

export abstract class Entity<T> {
  protected readonly _id: Uuid
  protected readonly _createdAt: CreatedAt
  protected _updatedAt: UpdatedAt
  public readonly props: T

  get id() {
    return this._id
  }

  updated() {
    this._updatedAt = UpdatedAt.create(new Date()).value as UpdatedAt
  }

  get createdAt() {
    return this._createdAt
  }

  get updatedAt() {
    return this._updatedAt
  }

  protected constructor({ props, id, createdAt, updatedAt }: EntityConstructor<T>) {
    this._id = id ?? (Uuid.create(crypto.randomUUID()).value as Uuid)
    this._createdAt = createdAt ?? (CreatedAt.create(new Date()).value as CreatedAt)
    this._updatedAt = updatedAt ?? (UpdatedAt.create(new Date()).value as UpdatedAt)
    this.props = props
  }
}
