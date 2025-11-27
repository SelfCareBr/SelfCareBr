import { prisma } from '@backend/shared/database'

import {
  PsychologistConfirmationCodesRepositoryInterface,
  DeleteConfirmationCodeBy,
  FindUniqueConfirmationCode,
  FindFirstConfirmationCode,
  FindManyConfirmationCodesByPhone,
} from '../../../../domain/contracts/database/repositories'
import { PsychologistConfirmationCode } from '../../../../domain/entities'
import { PsychologistConfirmationCodeMapper } from '../mappers'

export class PrismaPsychologistConfirmationCodes
  implements PsychologistConfirmationCodesRepositoryInterface
{
  async findFirst(input: FindFirstConfirmationCode): Promise<PsychologistConfirmationCode | null> {
    const psychologistConfirmationCodeModel =
      await prisma.psychologistConfirmationCodeModel.findFirst({
        where: {
          OR: [
            { id: input.id?.value },
            { confirmationCode: input.confirmationCode?.value },
            { objectiveType: input.objectiveType?.value },
            { phone: input.phone?.value },
            { createdAt: input.createdAt?.value },
            { expiresAt: input.expiresAt?.value },
          ],
        },
      })

    let psychologistTokensEntity = null
    if (psychologistConfirmationCodeModel)
      psychologistTokensEntity = PsychologistConfirmationCodeMapper.toDomain(
        psychologistConfirmationCodeModel
      )

    return psychologistTokensEntity
  }

  async findUnique(
    input: FindUniqueConfirmationCode
  ): Promise<PsychologistConfirmationCode | null> {
    const psychologistConfirmationCodeModel =
      await prisma.psychologistConfirmationCodeModel.findFirst({
        where: {
          AND: [{ confirmationCode: input.confirmationCode?.value }, { phone: input.phone?.value }],
        },
      })

    let psychologistTokensEntity = null
    if (psychologistConfirmationCodeModel)
      psychologistTokensEntity = PsychologistConfirmationCodeMapper.toDomain(
        psychologistConfirmationCodeModel
      )

    return psychologistTokensEntity
  }

  async create(psychologistConfirmationCode: PsychologistConfirmationCode): Promise<void> {
    const psychologistConfirmationCodeModel = PsychologistConfirmationCodeMapper.toModel(
      psychologistConfirmationCode
    )

    await prisma.psychologistConfirmationCodeModel.create({
      data: psychologistConfirmationCodeModel,
    })
  }

  async deleteManyBy(input: DeleteConfirmationCodeBy): Promise<void> {
    await prisma.psychologistConfirmationCodeModel.deleteMany({
      where: {
        OR: [{ id: input.id?.value }, { phone: input.phone?.value }],
      },
    })
  }

  async findManyConfirmationCodes(): Promise<PsychologistConfirmationCode[]> {
    const psychologistConfirmationCodeModel =
      await prisma.psychologistConfirmationCodeModel.findMany()

    return psychologistConfirmationCodeModel.map((psychologistConfirmationCode) =>
      PsychologistConfirmationCodeMapper.toDomain(psychologistConfirmationCode)
    )
  }

  async findManyConfirmationCodesByPhone(
    input: FindManyConfirmationCodesByPhone
  ): Promise<PsychologistConfirmationCode[]> {
    const psychologistConfirmationCodeModel =
      await prisma.psychologistConfirmationCodeModel.findMany({
        where: {
          phone: input?.filter?.phone?.value,
        },
      })

    return psychologistConfirmationCodeModel.map((psychologistConfirmationCode) =>
      PsychologistConfirmationCodeMapper.toDomain(psychologistConfirmationCode)
    )
  }
}
