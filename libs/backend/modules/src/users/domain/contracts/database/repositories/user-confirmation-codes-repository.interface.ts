import { Uuid, Phone, CreatedAt, UpdatedAt, ConfirmationCode } from '@backend/shared/value-objects'

import { UserConfirmationCode, UserConfirmationCodeProps } from '../../../entities'

export type FindFirstConfirmationCode = Partial<
  UserConfirmationCodeProps & { id: Uuid; createdAt: CreatedAt; updatedAt: UpdatedAt }
>

export type FindUniqueConfirmationCode = {
  confirmationCode: ConfirmationCode
  phone: Phone
}

export type FindManyConfirmationCodesByPhone = {
  filter: {
    phone: Phone
  }
}

export type DeleteConfirmationCodeBy = {
  id?: Uuid
  phone?: Phone
}

export interface UserConfirmationCodesRepositoryInterface {
  create(userConfirmationCode: UserConfirmationCode): Promise<void>
  findUnique(input: FindUniqueConfirmationCode): Promise<UserConfirmationCode | null>
  findFirst(input: FindFirstConfirmationCode): Promise<UserConfirmationCode | null>
  findManyConfirmationCodes(): Promise<UserConfirmationCode[]>
  findManyConfirmationCodesByPhone(
    input: FindManyConfirmationCodesByPhone
  ): Promise<UserConfirmationCode[]>
  deleteManyBy(input: DeleteConfirmationCodeBy): Promise<void>
}
