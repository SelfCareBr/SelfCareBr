import { PrismaClientManager, TransactionScope } from '@backend/shared/database'
import { checkDatabaseSync } from '@backend/shared/helpers'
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
    const availabilityData = psychologistEntity.props.availabilities.map((availability) => ({
      psychologistId: psychologistModel.id,
      weekDay: availability.weekDay,
      timeSlots: availability.timeSlots,
    }))
    const availabilityDataForSync = availabilityData.map((item) => ({
      ...item,
      id: item.weekDay,
    }))

    await this.transactionScope.run(async () => {
      const prisma = this.clientManager.getClient()

      await prisma.psychologistModel.upsert({
        create: {
          ...psychologistModel,
          availabilities: undefined,
        },
        update: {
          ...psychologistModel,
          availabilities: undefined,
        },
        where: { id: psychologistModel.id },
      })

      const psychologistAvailabilitiesInDb = await prisma.psychologistAvailabilityModel.findMany({
        where: { psychologistId: psychologistModel.id },
      })

      const {
        toCreate: psychologistAvailabilitiesToCreate,
        toUpdate: psychologistAvailabilitiesToUpdate,
        toDelete: psychologistAvailabilitiesToDelete,
      } = checkDatabaseSync({
        newData: availabilityDataForSync,
        databaseData: psychologistAvailabilitiesInDb.map((item) => ({ ...item, id: item.weekDay })),
      })

      const weekDaysToDelete = psychologistAvailabilitiesToDelete.map(
        (category) => category.weekDay
      )
      if (weekDaysToDelete.length) {
        await prisma.psychologistAvailabilityModel.deleteMany({
          where: {
            psychologistId: psychologistModel.id,
            weekDay: { in: weekDaysToDelete },
          },
        })
      }

      await Promise.all([
        prisma.psychologistAvailabilityModel.createMany({
          data: psychologistAvailabilitiesToCreate.map(({ weekDay, timeSlots }) => ({
            psychologistId: psychologistModel.id,
            weekDay,
            timeSlots,
          })),
        }),
        ...psychologistAvailabilitiesToUpdate.map(({ weekDay, timeSlots }) =>
          prisma.psychologistAvailabilityModel.update({
            data: { timeSlots },
            where: {
              psychologistId_weekDay: {
                psychologistId: psychologistModel.id,
                weekDay,
              },
            },
          })
        ),
      ])
    })
  }

  async findFirst(input: FindFirstInput): Promise<Psychologist | null> {
    const deletedAtFilter = this.buildActivatedStatusFilter(input.activatedStatusFilter.value)
    const prisma = this.clientManager.getClient()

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

    if (input.filter?.walletId?.value) {
      orConditions.push({ walletId: input.filter?.walletId.value })
    }

    const whereClause: Prisma.PsychologistModelWhereInput = {
      AND: [...(orConditions.length ? [{ OR: orConditions }] : [])],
      deletedAt: deletedAtFilter,
    }

    const psychologist = await prisma.psychologistModel.findFirst({
      where: whereClause,
      include: { availabilities: true },
    })

    if (!psychologist) return null

    return PsychologistMapper.toDomain(psychologist)
  }

  async isExists(input: FindUniqueInput): Promise<boolean> {
    const deletedAtFilter = this.buildActivatedStatusFilter(input.activatedStatusFilter.value)
    const prisma = this.clientManager.getClient()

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

    if (input?.filter?.walletId?.value) {
      orConditions.push({ walletId: input?.filter?.walletId.value })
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
    const prisma = this.clientManager.getClient()

    const psychologistsModel = await prisma.psychologistModel.findMany({
      orderBy: { name: 'asc' },
      where: {
        id: input?.filter?.ids?.length
          ? { in: input?.filter.ids.map((item) => item.value) }
          : undefined,

        deletedAt: deletedAtFilter,
      },
      include: { availabilities: true },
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
