import { PrismaClientManager, TransactionScope } from '@backend/shared/database'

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

  async findById(id: any): Promise<Consultation | null> {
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
}
