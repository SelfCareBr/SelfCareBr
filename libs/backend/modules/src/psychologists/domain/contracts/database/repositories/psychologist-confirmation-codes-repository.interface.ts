import { Uuid, Phone, CreatedAt, UpdatedAt, ConfirmationCode } from '@backend/shared/value-objects'

import { PsychologistConfirmationCode, PsychologistConfirmationCodeProps } from '../../../entities'

export type FindFirstConfirmationCode = Partial<
  PsychologistConfirmationCodeProps & { id: Uuid; createdAt: CreatedAt; updatedAt: UpdatedAt }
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

export interface PsychologistConfirmationCodesRepositoryInterface {
  create(psychologistConfirmationCode: PsychologistConfirmationCode): Promise<void>
  findUnique(input: FindUniqueConfirmationCode): Promise<PsychologistConfirmationCode | null>
  findFirst(input: FindFirstConfirmationCode): Promise<PsychologistConfirmationCode | null>
  findManyConfirmationCodes(): Promise<PsychologistConfirmationCode[]>
  findManyConfirmationCodesByPhone(
    input: FindManyConfirmationCodesByPhone
  ): Promise<PsychologistConfirmationCode[]>
  deleteManyBy(input: DeleteConfirmationCodeBy): Promise<void>
}
