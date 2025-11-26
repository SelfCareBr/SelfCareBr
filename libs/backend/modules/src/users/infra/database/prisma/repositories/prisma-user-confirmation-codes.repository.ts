import { prisma } from '@backend/shared/database'

import {
  UserConfirmationCodesRepositoryInterface,
  DeleteConfirmationCodeBy,
  FindUniqueConfirmationCode,
  FindFirstConfirmationCode,
  FindManyConfirmationCodesByPhone,
} from '../../../../domain/contracts/database/repositories'
import { UserConfirmationCode } from '../../../../domain/entities'
import { UserConfirmationCodeMapper } from '../mappers'

export class PrismaUserConfirmationCodes implements UserConfirmationCodesRepositoryInterface {
  async findFirst(input: FindFirstConfirmationCode): Promise<UserConfirmationCode | null> {
    const userConfirmationCodeModel = await prisma.userConfirmationCodeModel.findFirst({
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

    let userTokensEntity = null
    if (userConfirmationCodeModel)
      userTokensEntity = UserConfirmationCodeMapper.toDomain(userConfirmationCodeModel)

    return userTokensEntity
  }

  async findUnique(input: FindUniqueConfirmationCode): Promise<UserConfirmationCode | null> {
    const userConfirmationCodeModel = await prisma.userConfirmationCodeModel.findFirst({
      where: {
        AND: [{ confirmationCode: input.confirmationCode?.value }, { phone: input.phone?.value }],
      },
    })

    let userTokensEntity = null
    if (userConfirmationCodeModel)
      userTokensEntity = UserConfirmationCodeMapper.toDomain(userConfirmationCodeModel)

    return userTokensEntity
  }

  async create(userConfirmationCode: UserConfirmationCode): Promise<void> {
    const userConfirmationCodeModel = UserConfirmationCodeMapper.toModel(userConfirmationCode)

    await prisma.userConfirmationCodeModel.create({
      data: userConfirmationCodeModel,
    })
  }

  async deleteManyBy(input: DeleteConfirmationCodeBy): Promise<void> {
    await prisma.userConfirmationCodeModel.deleteMany({
      where: {
        OR: [{ id: input.id?.value }, { phone: input.phone?.value }],
      },
    })
  }

  async findManyConfirmationCodes(): Promise<UserConfirmationCode[]> {
    const userConfirmationCodeModel = await prisma.userConfirmationCodeModel.findMany()

    return userConfirmationCodeModel.map((userConfirmationCode) =>
      UserConfirmationCodeMapper.toDomain(userConfirmationCode)
    )
  }

  async findManyConfirmationCodesByPhone(
    input: FindManyConfirmationCodesByPhone
  ): Promise<UserConfirmationCode[]> {
    const userConfirmationCodeModel = await prisma.userConfirmationCodeModel.findMany({
      where: {
        phone: input?.filter?.phone?.value,
      },
    })

    return userConfirmationCodeModel.map((userConfirmationCode) =>
      UserConfirmationCodeMapper.toDomain(userConfirmationCode)
    )
  }
}
