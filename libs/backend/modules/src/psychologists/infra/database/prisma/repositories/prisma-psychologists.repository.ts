import { prisma, PrismaClientManager, TransactionScope } from '@backend/shared/database'
import { ActivatedStatusFilterTypes } from '@backend/shared/value-objects'
import { Prisma } from '@prisma/client'

import {
  PsychologistsRepositoryInterface,
  FindFirstInput,
  FindManyInput,
  FindUniqueInput,
} from '../../../../domain/contracts/database/repositories'
import { Psychologist } from '../../../../domain/entities'
import { PsychologistMapper } from '../mappers'

export class PrismaPsychologistsRepository implements PsychologistsRepositoryInterface {
  constructor(
    private clientManager: PrismaClientManager,
    private transactionScope: TransactionScope
  ) {}

  async save(psychologistEntity: Psychologist): Promise<void> {
    const psychologistModel = PsychologistMapper.toModel(psychologistEntity)

    await this.transactionScope.run(async () => {
      const prisma = this.clientManager.getClient()

      await prisma.psychologistModel.upsert({
        create: psychologistModel,
        update: psychologistModel,
        where: { id: psychologistModel.id },
      })
    })
  }

  async findFirst(input: FindFirstInput): Promise<Psychologist | null> {
    const deletedAtFilter = this.buildActivatedStatusFilter(input.activatedStatusFilter.value)

    const orConditions: Prisma.PsychologistModelWhereInput[] = []

    if (input.filter?.id?.value) {
      orConditions.push({ id: input.filter?.id.value })
    }

    if (input.filter?.crp?.value) {
      orConditions.push({ crp: input.filter?.crp.value })
    }

    if (input.filter?.phone?.value) {
      orConditions.push({ phone: input.filter?.phone.value })
    }

    if (input.filter?.email?.value) {
      orConditions.push({ email: input.filter?.email.value })
    }

    const whereClause: Prisma.PsychologistModelWhereInput = {
      AND: [...(orConditions.length ? [{ OR: orConditions }] : [])],
      deletedAt: deletedAtFilter,
    }

    const psychologist = await prisma.psychologistModel.findFirst({
      where: whereClause,
    })

    if (!psychologist) return null

    return PsychologistMapper.toDomain(psychologist)
  }

  async isExists(input: FindUniqueInput): Promise<boolean> {
    const deletedAtFilter = this.buildActivatedStatusFilter(input.activatedStatusFilter.value)

    const orConditions: Prisma.PsychologistModelWhereInput[] = []

    if (input?.filter?.id?.value) {
      orConditions.push({ id: input?.filter?.id.value })
    }

    if (input?.filter?.crp?.value) {
      orConditions.push({ crp: input?.filter?.crp.value })
    }

    if (input?.filter?.phone?.value) {
      orConditions.push({ phone: input?.filter?.phone.value })
    }

    if (input?.filter?.email?.value) {
      orConditions.push({ email: input?.filter?.email.value })
    }

    const whereClause: Prisma.PsychologistModelWhereInput = {
      ...(orConditions.length ? { OR: orConditions } : {}),
      deletedAt: deletedAtFilter,
    }

    const isExists = await prisma.psychologistModel
      .findFirst({
        where: whereClause,
        select: { id: true },
      })
      .then((res) => Boolean(res))

    return isExists
  }

  async findMany(input: FindManyInput): Promise<Psychologist[]> {
    const deletedAtFilter = this.buildActivatedStatusFilter(input.activatedStatusFilter.value)

    const psychologistsModel = await prisma.psychologistModel.findMany({
      orderBy: { name: 'asc' },
      where: {
        id: input?.filter?.ids?.length
          ? { in: input?.filter.ids.map((item) => item.value) }
          : undefined,

        deletedAt: deletedAtFilter,
      },
    })

    const psychologistEntities = psychologistsModel.map((item) => PsychologistMapper.toDomain(item))

    return psychologistEntities
  }

  private buildActivatedStatusFilter(activatedStatusFilter: string) {
    if (activatedStatusFilter === ActivatedStatusFilterTypes.ONLY_ACTIVATED) return null
    if (activatedStatusFilter === ActivatedStatusFilterTypes.ONLY_DEACTIVATED) return { not: null }
    return undefined
  }
}
