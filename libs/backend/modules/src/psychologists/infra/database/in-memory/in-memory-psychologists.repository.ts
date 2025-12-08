import { ActivatedStatusFilter, ActivatedStatusFilterTypes } from '@backend/shared/value-objects'

import {
  FindFirstInput,
  FindManyInput,
  FindUniqueInput,
  PsychologistsRepositoryInterface,
} from '../../../domain/contracts/database/repositories'
import { Psychologist } from '../../../domain/entities'

export class InMemoryPsychologistsRepository implements PsychologistsRepositoryInterface {
  private items: Psychologist[] = []

  constructor(items: Psychologist[] = []) {
    this.items = items
  }

  async save(entity: Psychologist): Promise<void> {
    const idx = this.items.findIndex((p) => p.id.value === entity.id.value)
    if (idx === -1) this.items.push(entity)
    else this.items[idx] = entity
  }

  async findFirst(input: FindFirstInput): Promise<Psychologist | null> {
    const items = this.applyActivatedStatusFilter(this.items, input.activatedStatusFilter)
    const found = items.find(
      (p) =>
        (input.filter?.id && p.id.value === input.filter.id.value) ||
        (input.filter?.email && p.email === input.filter.email.value) ||
        (input.filter?.phone && p.phone === input.filter.phone.value) ||
        (input.filter?.crp && p.crp === input.filter.crp.value) ||
        (input.filter?.walletId && p.walletId === input.filter.walletId.value)
    )
    return found ?? null
  }

  async isExists(input: FindUniqueInput): Promise<boolean> {
    const items = this.applyActivatedStatusFilter(this.items, input.activatedStatusFilter)
    const found = items.find(
      (p) =>
        (input.filter?.id && p.id.value === input.filter.id.value) ||
        (input.filter?.email && p.email === input.filter.email.value) ||
        (input.filter?.phone && p.phone === input.filter.phone.value) ||
        (input.filter?.crp && p.crp === input.filter.crp.value) ||
        (input.filter?.walletId && p.walletId === input.filter.walletId.value)
    )
    return Boolean(found)
  }

  async findMany(input: FindManyInput): Promise<Psychologist[]> {
    let items = this.applyActivatedStatusFilter(this.items, input.activatedStatusFilter)
    if (input?.filter?.ids?.length) {
      items = items.filter((p) => input.filter?.ids?.some((id) => id.value === p.id.value))
    }
    return items
  }

  private applyActivatedStatusFilter(items: Psychologist[], filter: ActivatedStatusFilter) {
    let result = items
    if (filter.value === ActivatedStatusFilterTypes.ONLY_ACTIVATED)
      result = result.filter((p) => !p.deletedAt)
    else if (filter.value === ActivatedStatusFilterTypes.ONLY_DEACTIVATED)
      result = result.filter((p) => !!p.deletedAt)
    return result
  }
}
