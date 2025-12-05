import { Cpf, Uuid, Phone, Email, ActivatedStatusFilter } from '@backend/shared/value-objects'

import { User } from '../../../entities'

export type FindFirstInput = {
  filter?: {
    id?: Uuid
    phone?: Phone
    cpf?: Cpf
    email?: Email
    walletId?: Uuid
  }
  activatedStatusFilter: ActivatedStatusFilter
}

export type FindUniqueInput = {
  filter?: {
    id?: Uuid
    phone?: Phone
    cpf?: Cpf
    email?: Email
    walletId?: Uuid
  }
  activatedStatusFilter: ActivatedStatusFilter
}

export type FindManyInput = {
  filter?: {
    ids?: Uuid[]
  }
  activatedStatusFilter: ActivatedStatusFilter
}

export interface UsersRepositoryInterface {
  save(userEntity: User): Promise<void>
  findMany(input: FindManyInput): Promise<User[]>
  findFirst(input: FindFirstInput): Promise<User | null>
  isExists(input: FindUniqueInput): Promise<boolean>
}
