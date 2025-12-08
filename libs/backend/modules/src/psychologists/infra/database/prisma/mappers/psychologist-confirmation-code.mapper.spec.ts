import {
  Uuid,
  ConfirmationCode,
  CreatedAt,
  ExpiresAt,
  Phone,
  UpdatedAt,
  ObjectiveType,
} from '@backend/shared/value-objects'

import {
  PsychologistConfirmationCode,
  createFakePsychologistConfirmationCode,
} from '../../../../domain/entities'
import { PsychologistConfirmationCodeMapper } from './psychologist-confirmation-code.mapper'

describe('Mapper - PsychologistConfirmationCode', () => {
  test('toModel', async () => {
    const psychologistConfirmationCode = createFakePsychologistConfirmationCode()

    const result = PsychologistConfirmationCodeMapper.toModel(psychologistConfirmationCode)

    expect(result).toEqual({
      id: psychologistConfirmationCode.id.value,
      phone: psychologistConfirmationCode.phone,
      confirmationCode: psychologistConfirmationCode.confirmationCode,
      objectiveType: psychologistConfirmationCode.objectiveType,
      createdAt: psychologistConfirmationCode.createdAt.value,
      updatedAt: psychologistConfirmationCode.updatedAt.value,
      expiresAt: psychologistConfirmationCode.expiresAt,
    })
  })

  test('toDomain', async () => {
    const psychologistConfirmationCode = PsychologistConfirmationCodeMapper.toModel(
      createFakePsychologistConfirmationCode({ phone: '5599999999999' })
    )

    const phoneProps = Phone.create(psychologistConfirmationCode.phone).value as Phone
    const idProps = Uuid.create(psychologistConfirmationCode.id).value as Uuid
    const confirmationCodeProps = ConfirmationCode.create(
      psychologistConfirmationCode.confirmationCode
    ).value as ConfirmationCode
    const objectiveTypeProps = ObjectiveType.create(psychologistConfirmationCode.objectiveType)
      .value as ObjectiveType
    const createdAtProps = CreatedAt.create(psychologistConfirmationCode.createdAt)
      .value as CreatedAt
    const updatedAtProps = UpdatedAt.create(psychologistConfirmationCode.updatedAt)
      .value as UpdatedAt
    const expiresAtProps = ExpiresAt.create(psychologistConfirmationCode.expiresAt)
      .value as ExpiresAt

    const psychologistConfirmationCodeEntity = PsychologistConfirmationCode.create({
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

    const result = PsychologistConfirmationCodeMapper.toDomain(psychologistConfirmationCode)

    expect(result).toEqual(psychologistConfirmationCodeEntity)
  })
})
