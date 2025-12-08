import { PrismaClientManager, TransactionScope } from '@backend/shared/database'
import { Uuid } from '@backend/shared/value-objects'

import {
  Consultation,
  ConsultationsRepositoryInterface,
  FindBySlotInput,
  FindByUserSlotInput,
} from '../../../../domain'
import { ConsultationMapper } from '../mappers'

export class PrismaConsultationsRepository implements ConsultationsRepositoryInterface {
  constructor(
    private clientManager: PrismaClientManager,
    private transactionScope: TransactionScope
  ) {}

  async save(entity: Consultation): Promise<void> {
    const model = ConsultationMapper.toModel(entity)

    await this.transactionScope.run(async () => {
      const prisma = this.clientManager.getClient()

      await prisma.consultationModel.upsert({
        create: model,
        update: model,
        where: { id: model.id },
      })
    })
  }

  async findById(id: Uuid): Promise<Consultation | null> {
    const prisma = this.clientManager.getClient()

    const model = await prisma.consultationModel.findFirst({
      where: { id: id.value, deletedAt: null },
    })

    if (!model) return null

    return ConsultationMapper.toDomain(model)
  }

  async findByPsychologistAndDate(input: FindBySlotInput): Promise<Consultation | null> {
    const prisma = this.clientManager.getClient()

    const model = await prisma.consultationModel.findFirst({
      where: {
        psychologistId: input.psychologistId.value,
        scheduledAt: input.scheduledAt,
        deletedAt: null,
      },
    })

    return model ? ConsultationMapper.toDomain(model) : null
  }

  async findByUserAndDate(input: FindByUserSlotInput): Promise<Consultation | null> {
    const prisma = this.clientManager.getClient()

    const model = await prisma.consultationModel.findFirst({
      where: {
        userId: input.userId.value,
        scheduledAt: input.scheduledAt,
        deletedAt: null,
      },
    })

    return model ? ConsultationMapper.toDomain(model) : null
  }

  async findManyByUser(userId: Uuid): Promise<Consultation[]> {
    const prisma = this.clientManager.getClient()

    const models = await prisma.consultationModel.findMany({
      where: { userId: userId.value, deletedAt: null },
      orderBy: { scheduledAt: 'asc' },
    })

    return models.map((model) => ConsultationMapper.toDomain(model))
  }

  async findManyByUserIncludingCanceled(userId: Uuid): Promise<Consultation[]> {
    const prisma = this.clientManager.getClient()

    const models = await prisma.consultationModel.findMany({
      where: { userId: userId.value },
      orderBy: { scheduledAt: 'asc' },
    })

    return models.map((model) => ConsultationMapper.toDomain(model))
  }

  async findManyByPsychologist(psychologistId: Uuid): Promise<Consultation[]> {
    const prisma = this.clientManager.getClient()

    const models = await prisma.consultationModel.findMany({
      where: { psychologistId: psychologistId.value, deletedAt: null },
      orderBy: { scheduledAt: 'asc' },
    })

    return models.map((model) => ConsultationMapper.toDomain(model))
  }

  async hasCompletedConsultationBetween(userId: Uuid, psychologistId: Uuid): Promise<boolean> {
    const prisma = this.clientManager.getClient()

    const count = await prisma.consultationModel.count({
      where: {
        userId: userId.value,
        psychologistId: psychologistId.value,
        status: 'completed',
        deletedAt: null,
      },
    })

    return count > 0
  }
}
