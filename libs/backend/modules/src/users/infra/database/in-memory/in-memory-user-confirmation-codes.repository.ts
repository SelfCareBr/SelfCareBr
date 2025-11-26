import {
  UserConfirmationCodesRepositoryInterface,
  DeleteConfirmationCodeBy,
  FindUniqueConfirmationCode,
  FindFirstConfirmationCode,
  FindManyConfirmationCodesByPhone,
} from '../../../domain/contracts/database/repositories'
import { UserConfirmationCode } from '../../../domain/entities'

export class InMemoryUserConfirmationCodesRepository
  implements UserConfirmationCodesRepositoryInterface
{
  private items: UserConfirmationCode[] = []

  async findFirst(input: FindFirstConfirmationCode): Promise<UserConfirmationCode | null> {
    const userConfirmationCode =
      this.items.find(
        (userConfirmationCode) =>
          (input.id && userConfirmationCode.id.value === input.id.value) ||
          (input.phone && userConfirmationCode.phone === input.phone.value) ||
          (input.confirmationCode &&
            userConfirmationCode.confirmationCode === input.confirmationCode.value) ||
          (input.objectiveType &&
            userConfirmationCode.objectiveType === input.objectiveType.value) ||
          (input.createdAt && userConfirmationCode.createdAt.value === input.createdAt.value) ||
          (input.expiresAt && userConfirmationCode.expiresAt === input.expiresAt.value)
      ) ?? null

    return userConfirmationCode
  }

  async findUnique(input: FindUniqueConfirmationCode): Promise<UserConfirmationCode | null> {
    const userConfirmationCode =
      this.items.find(
        (userConfirmationCode) =>
          userConfirmationCode.phone === input.phone.value &&
          userConfirmationCode.confirmationCode === input.confirmationCode.value
      ) ?? null

    return userConfirmationCode
  }

  async create(userConfirmationCode: UserConfirmationCode): Promise<void> {
    this.items.push(userConfirmationCode)
  }

  async deleteManyBy(input: DeleteConfirmationCodeBy): Promise<void> {
    this.items = this.items.filter(
      (item) => item.id.value !== input.id?.value && item.phone !== input.phone?.value
    )
  }

  async findManyConfirmationCodes(): Promise<UserConfirmationCode[]> {
    return this.items
  }

  async findManyConfirmationCodesByPhone(
    input: FindManyConfirmationCodesByPhone
  ): Promise<UserConfirmationCode[]> {
    let userConfirmationCodes = this.items

    userConfirmationCodes = userConfirmationCodes.filter(
      (userConfirmationCode) => userConfirmationCode.phone === input.filter.phone.value
    )

    return userConfirmationCodes
  }
}
