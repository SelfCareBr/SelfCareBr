import { ActivatedStatusFilter, ActivatedStatusFilterTypes } from '@backend/shared/value-objects'

import {
  UsersRepositoryInterface,
  FindFirstInput,
  FindManyInput,
  FindUniqueInput,
} from '../../../domain/contracts/database/repositories'
import { User } from '../../../domain/entities'

export class InMemoryUsersRepository implements UsersRepositoryInterface {
  private items: User[] = []

  constructor(users: User[] = []) {
    this.items = users
  }

  async save(userEntity: User): Promise<void> {
    const itemIndex = this.items.findIndex((item) => item.id.value === userEntity.id.value)

    if (itemIndex === -1) {
      this.items.push(userEntity)
    } else {
      this.items[itemIndex] = userEntity
    }
  }

  async findFirst(input: FindFirstInput): Promise<User | null> {
    const activeUsers = this.applyActivatedStatusFilter(this.items, input.activatedStatusFilter)
    const user = activeUsers.find(
      (user) =>
        (input.filter?.id && user.id.value === input.filter?.id.value) ||
        (input.filter?.cpf && user.cpf === input.filter?.cpf.value) ||
        (input.filter?.phone && user.phone === input.filter?.phone.value) ||
        (input.filter?.email && user.email === input.filter?.email.value) ||
        (input.filter?.walletId && user.walletId === input.filter?.walletId.value)
    )

    return user ?? null
  }

  async isExists(input: FindUniqueInput): Promise<boolean> {
    const activeUsers = this.applyActivatedStatusFilter(this.items, input.activatedStatusFilter)
    const isExists = activeUsers.find(
      (user) =>
        (input.filter?.id && user.id.value === input.filter?.id.value) ||
        (input.filter?.cpf && user.cpf === input.filter?.cpf.value) ||
        (input.filter?.phone && user.phone === input.filter?.phone.value) ||
        (input.filter?.email && user.email === input.filter?.email.value) ||
        (input.filter?.walletId && user.walletId === input.filter?.walletId.value)
    )

    return Boolean(isExists)
  }

  async findMany(input: FindManyInput): Promise<User[]> {
    let users = this.applyActivatedStatusFilter(this.items, input.activatedStatusFilter)
    if (input?.filter?.ids?.length) {
      users = users.filter((user) => input?.filter?.ids?.some((id) => id.value === user.id.value))
    }

    return users
  }

  private applyActivatedStatusFilter(users: User[], filter: ActivatedStatusFilter) {
    let result = users
    if (filter.value === ActivatedStatusFilterTypes.ONLY_ACTIVATED)
      result = result.filter((p) => !p.deletedAt)
    else if (filter.value === ActivatedStatusFilterTypes.ONLY_DEACTIVATED)
      result = result.filter((p) => !!p.deletedAt)
    return result
  }
}
