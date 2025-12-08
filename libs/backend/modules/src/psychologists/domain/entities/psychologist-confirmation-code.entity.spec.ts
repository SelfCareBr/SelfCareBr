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

import {
  PsychologistConfirmationCodeProps,
  PsychologistConfirmationCode,
} from './psychologist-confirmation-code.entity'
import { createFakePsychologistConfirmationCode } from './psychologist-confirmation-code.entity.fake'

const VALID_ID = Uuid.create('43f987d1-1457-4bd2-be40-a4e9064522f5').value as Uuid
const VALID_CREATED_AT = CreatedAt.create(new Date()).value as CreatedAt
const VALID_UPDATED_AT = UpdatedAt.create(new Date()).value as UpdatedAt

describe('Entity - PsychologistConfirmationCode', () => {
  let createProps: PsychologistConfirmationCodeProps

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
    const psychologistConfirmationCode = PsychologistConfirmationCode.create({
      props: createProps,
      id: null,
      createdAt: null,
      updatedAt: null,
    })

    expect(psychologistConfirmationCode.id).toBeDefined()
    expect(psychologistConfirmationCode.createdAt).toBeDefined()
    expect(psychologistConfirmationCode.updatedAt).toBeDefined()
    expect(psychologistConfirmationCode.phone).toEqual(createProps.phone.value)
    expect(psychologistConfirmationCode.confirmationCode).toEqual(
      createProps.confirmationCode.value
    )
    expect(psychologistConfirmationCode.expiresAt).toEqual(createProps.expiresAt.value)
    expect(psychologistConfirmationCode.objectiveType).toEqual(createProps.objectiveType.value)
    expect(psychologistConfirmationCode.isExpired).toEqual(false)
  })

  test('Constructor com dados para a abstract entity', () => {
    const psychologistConfirmationCode = PsychologistConfirmationCode.create({
      props: createProps,
      id: VALID_ID,
      createdAt: VALID_CREATED_AT,
      updatedAt: VALID_UPDATED_AT,
    })

    expect(psychologistConfirmationCode.id).toEqual(VALID_ID)
    expect(psychologistConfirmationCode.createdAt).toEqual(VALID_CREATED_AT)
    expect(psychologistConfirmationCode.updatedAt).toEqual(VALID_UPDATED_AT)
    expect(psychologistConfirmationCode.phone).toEqual(createProps.phone.value)
    expect(psychologistConfirmationCode.confirmationCode).toEqual(
      createProps.confirmationCode.value
    )
    expect(psychologistConfirmationCode.expiresAt).toEqual(createProps.expiresAt.value)
    expect(psychologistConfirmationCode.objectiveType).toEqual(createProps.objectiveType.value)
    expect(psychologistConfirmationCode.isExpired).toEqual(false)
  })

  test('toPresentation', async () => {
    const psychologistConfirmationCode = createFakePsychologistConfirmationCode()

    const result = psychologistConfirmationCode.toPresentation()

    expect(result).toEqual({
      id: psychologistConfirmationCode.id.value,
      phone: psychologistConfirmationCode.phone,
      confirmationCode: psychologistConfirmationCode.confirmationCode,
      objectiveType: psychologistConfirmationCode.objectiveType,
      createdAt: psychologistConfirmationCode.createdAt.value.toISOString(),
      updatedAt: psychologistConfirmationCode.updatedAt.value.toISOString(),
      expiresAt: psychologistConfirmationCode.expiresAt.toISOString(),
    })
  })
})
