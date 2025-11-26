import { prisma, PrismaClientManager, TransactionScope } from '@backend/shared/database'
import { ActivatedStatusFilterTypes } from '@backend/shared/value-objects'
import { Prisma } from '@prisma/client'

import {
  UsersRepositoryInterface,
  FindFirstInput,
  FindManyInput,
  FindUniqueInput,
} from '../../../../domain/contracts/database/repositories'
import { User } from '../../../../domain/entities'
import { UserMapper } from '../mappers'

export class PrismaUsersRepository implements UsersRepositoryInterface {
  constructor(
    private clientManager: PrismaClientManager,
    private transactionScope: TransactionScope
  ) {}

  async save(userEntity: User): Promise<void> {
    const userModel = UserMapper.toModel(userEntity)

    await this.transactionScope.run(async () => {
      const prisma = this.clientManager.getClient()

      const existing = await prisma.userModel.findUnique({
        where: { id: userModel.id },
        select: { id: true },
      })

      if (existing) {
        await prisma.userModel.update({
          where: { id: userModel.id },
          data: userModel,
        })
      } else {
        await prisma.userModel.create({
          data: userModel,
        })
      }
    })
  }

  async findFirst(input: FindFirstInput): Promise<User | null> {
    const deletedAtFilter = this.buildActivatedStatusFilter(input.activatedStatusFilter.value)

    const orConditions: Prisma.UserModelWhereInput[] = []

    if (input.filter?.id?.value) {
      orConditions.push({ id: input.filter?.id.value })
    }

    if (input.filter?.cpf?.value) {
      orConditions.push({ cpf: input.filter?.cpf.value })
    }

    if (input.filter?.phone?.value) {
      orConditions.push({ phone: input.filter?.phone.value })
    }

    if (input.filter?.email?.value) {
      orConditions.push({ email: input.filter?.email.value })
    }

    const whereClause: Prisma.UserModelWhereInput = {
      AND: [...(orConditions.length ? [{ OR: orConditions }] : [])],
      deletedAt: deletedAtFilter,
    }

    const user = await prisma.userModel.findFirst({
      where: whereClause,
    })

    if (!user) return null

    return UserMapper.toDomain(user)
  }

  async isExists(input: FindUniqueInput): Promise<boolean> {
    const deletedAtFilter = this.buildActivatedStatusFilter(input.activatedStatusFilter.value)

    const orConditions: Prisma.UserModelWhereInput[] = []

    if (input?.filter?.id?.value) {
      orConditions.push({ id: input?.filter?.id.value })
    }

    if (input?.filter?.cpf?.value) {
      orConditions.push({ cpf: input?.filter?.cpf.value })
    }

    if (input?.filter?.phone?.value) {
      orConditions.push({ phone: input?.filter?.phone.value })
    }

    if (input?.filter?.email?.value) {
      orConditions.push({ email: input?.filter?.email.value })
    }

    const whereClause: Prisma.UserModelWhereInput = {
      ...(orConditions.length ? { OR: orConditions } : {}),
      deletedAt: deletedAtFilter,
    }

    const isExists = await prisma.userModel
      .findFirst({
        where: whereClause,
        select: { id: true },
      })
      .then((res) => Boolean(res))

    return isExists
  }

  async findMany(input: FindManyInput): Promise<User[]> {
    const deletedAtFilter = this.buildActivatedStatusFilter(input.activatedStatusFilter.value)

    const usersModel = await prisma.userModel.findMany({
      orderBy: { name: 'asc' },
      where: {
        id: input?.filter?.ids?.length
          ? { in: input?.filter.ids.map((item) => item.value) }
          : undefined,

        deletedAt: deletedAtFilter,
      },
    })

    const userEntities = usersModel.map((item) => UserMapper.toDomain(item))

    return userEntities
  }

  private buildActivatedStatusFilter(activatedStatusFilter: string) {
    if (activatedStatusFilter === ActivatedStatusFilterTypes.ONLY_ACTIVATED) return null
    if (activatedStatusFilter === ActivatedStatusFilterTypes.ONLY_DEACTIVATED) return { not: null }
    return undefined
  }
}
