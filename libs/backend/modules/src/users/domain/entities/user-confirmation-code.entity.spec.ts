import {
  Uuid,
  ConfirmationCode,
  ExpiresAt,
  CreatedAt,
  UpdatedAt,
  Phone,
  ConfirmationCodeObjectiveTypes,
  ObjectiveType,
} from '@backend/shared/value-objects'

import { UserConfirmationCodeProps, UserConfirmationCode } from './user-confirmation-code.entity'
import { createFakeUserConfirmationCode } from './user-confirmation-code.entity.fake'

const VALID_ID = Uuid.create('43f987d1-1457-4bd2-be40-a4e9064522f5').value as Uuid
const VALID_CREATED_AT = CreatedAt.create(new Date()).value as CreatedAt
const VALID_UPDATED_AT = UpdatedAt.create(new Date()).value as UpdatedAt

describe('Entity - UserConfirmationCode', () => {
  let createProps: UserConfirmationCodeProps

  beforeEach(() => {
    const expiresAt = new Date()
    expiresAt.setUTCMinutes(expiresAt.getUTCMinutes() + 3)

    createProps = {
      phone: Phone.create('5537996690461').value as Phone,
      confirmationCode: ConfirmationCode.create('123456').value as ConfirmationCode,
      expiresAt: ExpiresAt.create(expiresAt).value as ExpiresAt,
      objectiveType: ObjectiveType.create(ConfirmationCodeObjectiveTypes.SIGNUP)
        .value as ObjectiveType,
    }
  })

  test('Constructor sem dados para a abstract entity', () => {
    const userConfirmationCode = UserConfirmationCode.create({
      props: createProps,
      id: null,
      createdAt: null,
      updatedAt: null,
    })

    expect(userConfirmationCode.id).toBeDefined()
    expect(userConfirmationCode.createdAt).toBeDefined()
    expect(userConfirmationCode.updatedAt).toBeDefined()
    expect(userConfirmationCode.phone).toEqual(createProps.phone.value)
    expect(userConfirmationCode.confirmationCode).toEqual(createProps.confirmationCode.value)
    expect(userConfirmationCode.expiresAt).toEqual(createProps.expiresAt.value)
    expect(userConfirmationCode.objectiveType).toEqual(createProps.objectiveType.value)
    expect(userConfirmationCode.isExpired).toEqual(false)
  })

  test('Constructor com dados para a abstract entity', () => {
    const userConfirmationCode = UserConfirmationCode.create({
      props: createProps,
      id: VALID_ID,
      createdAt: VALID_CREATED_AT,
      updatedAt: VALID_UPDATED_AT,
    })

    expect(userConfirmationCode.id).toEqual(VALID_ID)
    expect(userConfirmationCode.createdAt).toEqual(VALID_CREATED_AT)
    expect(userConfirmationCode.updatedAt).toEqual(VALID_UPDATED_AT)
    expect(userConfirmationCode.phone).toEqual(createProps.phone.value)
    expect(userConfirmationCode.confirmationCode).toEqual(createProps.confirmationCode.value)
    expect(userConfirmationCode.expiresAt).toEqual(createProps.expiresAt.value)
    expect(userConfirmationCode.objectiveType).toEqual(createProps.objectiveType.value)
    expect(userConfirmationCode.isExpired).toEqual(false)
  })

  test('toPresentation', async () => {
    const userConfirmationCode = createFakeUserConfirmationCode()

    const result = userConfirmationCode.toPresentation()

    expect(result).toEqual({
      id: userConfirmationCode.id.value,
      phone: userConfirmationCode.phone,
      confirmationCode: userConfirmationCode.confirmationCode,
      objectiveType: userConfirmationCode.objectiveType,
      createdAt: userConfirmationCode.createdAt.value.toISOString(),
      updatedAt: userConfirmationCode.updatedAt.value.toISOString(),
      expiresAt: userConfirmationCode.expiresAt.toISOString(),
    })
  })
})
