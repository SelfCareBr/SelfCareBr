import { ActivatedStatusFilter, Email, Phone, Uuid, Crp } from '@backend/shared/value-objects'

import { Psychologist } from '../../../entities'

export type FindFirstInput = {
  filter?: {
    id?: Uuid
    email?: Email
    phone?: Phone
    crp?: Crp
    walletId?: Uuid
  }
  activatedStatusFilter: ActivatedStatusFilter
}

export type FindUniqueInput = {
  filter?: {
    id?: Uuid
    email?: Email
    phone?: Phone
    crp?: Crp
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

export interface PsychologistsRepositoryInterface {
  save(entity: Psychologist): Promise<void>
  findMany(input: FindManyInput): Promise<Psychologist[]>
  findFirst(input: FindFirstInput): Promise<Psychologist | null>
  isExists(input: FindUniqueInput): Promise<boolean>
}
