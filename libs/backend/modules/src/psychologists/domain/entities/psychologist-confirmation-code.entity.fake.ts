import {
  Uuid,
  ConfirmationCode,
  CreatedAt,
  ExpiresAt,
  Phone,
  UpdatedAt,
  ConfirmationCodeObjectiveTypes,
  ObjectiveType,
} from '@backend/shared/value-objects'

import { PsychologistConfirmationCode } from '.'

type PsychologistConfirmationCodeOverrides = {
  id?: string
  phone?: string
  confirmationCode?: string
  objectiveType?: string
  createdAt?: Date
  updatedAt?: Date
  expiresAt?: Date
}

export function createFakePsychologistConfirmationCode(
  overrides?: PsychologistConfirmationCodeOverrides
) {
  const id = overrides?.id ?? null
  const phone = overrides?.phone ?? '5599999999999'
  const confirmationCode = overrides?.confirmationCode ?? '123456'
  const objectiveType = overrides?.objectiveType ?? ConfirmationCodeObjectiveTypes.SIGNUP
  const createdAt = overrides?.createdAt ?? null
  const updatedAt = overrides?.updatedAt ?? null
  const expiresDate = new Date()

  expiresDate.setUTCMinutes(expiresDate.getUTCMinutes() + 3)
  const expiresAt = overrides?.expiresAt ?? expiresDate

  let idProps = null
  if (id) idProps = Uuid.create(id).value as Uuid

  let createdAtProps = null
  if (createdAt) createdAtProps = CreatedAt.create(createdAt).value as CreatedAt

  let updatedAtProps = null
  if (updatedAt) updatedAtProps = UpdatedAt.create(updatedAt).value as UpdatedAt

  const phoneProps = Phone.create(phone).value as Phone
  const confirmationCodeProps = ConfirmationCode.create(confirmationCode).value as ConfirmationCode
  const objectiveTypeProps = ObjectiveType.create(objectiveType).value as ObjectiveType
  const expiresAtProps = ExpiresAt.create(expiresAt).value as ExpiresAt

  const psychologistConfirmationCode = PsychologistConfirmationCode.create({
    props: {
      phone: phoneProps,
      confirmationCode: confirmationCodeProps,
      expiresAt: expiresAtProps,
      objectiveType: objectiveTypeProps,
    },
    id: idProps,
    createdAt: createdAtProps,
    updatedAt: updatedAtProps,
  })

  return psychologistConfirmationCode
}
