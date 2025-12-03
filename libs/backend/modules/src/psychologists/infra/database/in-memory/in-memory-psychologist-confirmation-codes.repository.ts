import {
  PsychologistConfirmationCodesRepositoryInterface,
  DeleteConfirmationCodeBy,
  FindUniqueConfirmationCode,
  FindFirstConfirmationCode,
  FindManyConfirmationCodesByPhone,
} from '../../../domain/contracts/database/repositories'
import { PsychologistConfirmationCode } from '../../../domain/entities'

export class InMemoryPsychologistConfirmationCodesRepository
  implements PsychologistConfirmationCodesRepositoryInterface
{
  private items: PsychologistConfirmationCode[] = []

  async findFirst(input: FindFirstConfirmationCode): Promise<PsychologistConfirmationCode | null> {
    const psychologistConfirmationCode =
      this.items.find(
        (psychologistConfirmationCode) =>
          (input.id && psychologistConfirmationCode.id.value === input.id.value) ||
          (input.phone && psychologistConfirmationCode.phone === input.phone.value) ||
          (input.confirmationCode &&
            psychologistConfirmationCode.confirmationCode === input.confirmationCode.value) ||
          (input.objectiveType &&
            psychologistConfirmationCode.objectiveType === input.objectiveType.value) ||
          (input.createdAt &&
            psychologistConfirmationCode.createdAt.value === input.createdAt.value) ||
          (input.expiresAt && psychologistConfirmationCode.expiresAt === input.expiresAt.value)
      ) ?? null

    return psychologistConfirmationCode
  }

  async findUnique(
    input: FindUniqueConfirmationCode
  ): Promise<PsychologistConfirmationCode | null> {
    const psychologistConfirmationCode =
      this.items.find(
        (psychologistConfirmationCode) =>
          psychologistConfirmationCode.phone === input.phone.value &&
          psychologistConfirmationCode.confirmationCode === input.confirmationCode.value
      ) ?? null

    return psychologistConfirmationCode
  }

  async create(psychologistConfirmationCode: PsychologistConfirmationCode): Promise<void> {
    this.items.push(psychologistConfirmationCode)
  }

  async deleteManyBy(input: DeleteConfirmationCodeBy): Promise<void> {
    this.items = this.items.filter(
      (item) => item.id.value !== input.id?.value && item.phone !== input.phone?.value
    )
  }

  async findManyConfirmationCodes(): Promise<PsychologistConfirmationCode[]> {
    return this.items
  }

  async findManyConfirmationCodesByPhone(
    input: FindManyConfirmationCodesByPhone
  ): Promise<PsychologistConfirmationCode[]> {
    let psychologistConfirmationCodes = this.items

    psychologistConfirmationCodes = psychologistConfirmationCodes.filter(
      (psychologistConfirmationCode) =>
        psychologistConfirmationCode.phone === input.filter.phone.value
    )

    return psychologistConfirmationCodes
  }
}
