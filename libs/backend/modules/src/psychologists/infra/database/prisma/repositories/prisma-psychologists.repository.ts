import { prisma, PrismaClientManager, TransactionScope } from '@backend/shared/database'
import { ActivatedStatusFilterTypes } from '@backend/shared/value-objects'
import { Prisma } from '@prisma/client'

import {
  FindFirstInput,
  FindManyInput,
  FindUniqueInput,
  PsychologistsRepositoryInterface,
} from '../../../../domain/contracts/database/repositories'
import { Psychologist } from '../../../../domain/entities'
import { PsychologistMapper } from '../mappers'

export class PrismaPsychologistsRepository implements PsychologistsRepositoryInterface {
  constructor(
    private clientManager: PrismaClientManager,
    private transactionScope: TransactionScope
  ) {}

  async save(entity: Psychologist): Promise<void> {
    const model = PsychologistMapper.toModel(entity)
    await this.transactionScope.run(async () => {
      const client = this.clientManager.getClient()
      const existing = await client.psychologistModel.findUnique({
        where: { id: model.id },
        select: { id: true },
      })
      if (existing) {
        await client.psychologistModel.update({
          where: { id: model.id },
          data: model,
        })
      } else {
        await client.psychologistModel.create({ data: model })
      }
    })
  }

  async findFirst(input: FindFirstInput): Promise<Psychologist | null> {
    const deletedAtFilter = this.buildActivatedStatusFilter(input.activatedStatusFilter.value)
    const orConditions: Prisma.PsychologistModelWhereInput[] = []
    if (input.filter?.id?.value) orConditions.push({ id: input.filter.id.value })
    if (input.filter?.email?.value) orConditions.push({ email: input.filter.email.value })
    if (input.filter?.phone?.value) orConditions.push({ phone: input.filter.phone.value })
    if (input.filter?.crp?.value) orConditions.push({ crp: input.filter.crp.value })

    const whereClause: Prisma.PsychologistModelWhereInput = {
      AND: [...(orConditions.length ? [{ OR: orConditions }] : [])],
      deletedAt: deletedAtFilter,
    }

    const model = await prisma.psychologistModel.findFirst({ where: whereClause })
    if (!model) return null
    return PsychologistMapper.toDomain(model)
  }

  async isExists(input: FindUniqueInput): Promise<boolean> {
    const deletedAtFilter = this.buildActivatedStatusFilter(input.activatedStatusFilter.value)
    const orConditions: Prisma.PsychologistModelWhereInput[] = []
    if (input.filter?.id?.value) orConditions.push({ id: input.filter.id.value })
    if (input.filter?.email?.value) orConditions.push({ email: input.filter.email.value })
    if (input.filter?.phone?.value) orConditions.push({ phone: input.filter.phone.value })
    if (input.filter?.crp?.value) orConditions.push({ crp: input.filter.crp.value })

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
    const models = await prisma.psychologistModel.findMany({
      orderBy: { name: 'asc' },
      where: {
        id: input?.filter?.ids?.length ? { in: input.filter?.ids?.map((i) => i.value) } : undefined,
        deletedAt: deletedAtFilter,
      },
    })
    return models.map((m) => PsychologistMapper.toDomain(m))
  }

  private buildActivatedStatusFilter(activatedStatusFilter: string) {
    if (activatedStatusFilter === ActivatedStatusFilterTypes.ONLY_ACTIVATED) return null
    if (activatedStatusFilter === ActivatedStatusFilterTypes.ONLY_DEACTIVATED) return { not: null }
    return undefined
  }
}
