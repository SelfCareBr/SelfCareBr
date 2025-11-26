import {
  Uuid,
  ConfirmationCode,
  CreatedAt,
  ExpiresAt,
  Phone,
  UpdatedAt,
  ObjectiveType,
} from '@backend/shared/value-objects'

import { UserConfirmationCode, createFakeUserConfirmationCode } from '../../../../domain/entities'
import { UserConfirmationCodeMapper } from './user-confirmation-code.mapper'

describe('Mapper - UserConfirmationCode', () => {
  test('toModel', async () => {
    const userConfirmationCode = createFakeUserConfirmationCode()

    const result = UserConfirmationCodeMapper.toModel(userConfirmationCode)

    expect(result).toEqual({
      id: userConfirmationCode.id.value,
      phone: userConfirmationCode.phone,
      confirmationCode: userConfirmationCode.confirmationCode,
      objectiveType: userConfirmationCode.objectiveType,
      createdAt: userConfirmationCode.createdAt.value,
      updatedAt: userConfirmationCode.updatedAt.value,
      expiresAt: userConfirmationCode.expiresAt,
    })
  })

  test('toDomain', async () => {
    const userConfirmationCode = UserConfirmationCodeMapper.toModel(
      createFakeUserConfirmationCode({ phone: '5599999999999' })
    )

    const phoneProps = Phone.create(userConfirmationCode.phone).value as Phone
    const idProps = Uuid.create(userConfirmationCode.id).value as Uuid
    const confirmationCodeProps = ConfirmationCode.create(userConfirmationCode.confirmationCode)
      .value as ConfirmationCode
    const objectiveTypeProps = ObjectiveType.create(userConfirmationCode.objectiveType)
      .value as ObjectiveType
    const createdAtProps = CreatedAt.create(userConfirmationCode.createdAt).value as CreatedAt
    const updatedAtProps = UpdatedAt.create(userConfirmationCode.updatedAt).value as UpdatedAt
    const expiresAtProps = ExpiresAt.create(userConfirmationCode.expiresAt).value as ExpiresAt

    const userConfirmationCodeEntity = UserConfirmationCode.create({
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

    const result = UserConfirmationCodeMapper.toDomain(userConfirmationCode)

    expect(result).toEqual(userConfirmationCodeEntity)
  })
})
