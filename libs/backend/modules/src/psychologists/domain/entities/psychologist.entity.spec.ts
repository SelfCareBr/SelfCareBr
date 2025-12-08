import {
  CreatedAt,
  Email,
  ImageName,
  Password,
  PersonName,
  Phone,
  Uuid,
  Currency,
  Crp,
  Specialty,
  UpdatedAt,
  Jwt,
} from '@backend/shared/value-objects'

import {
  Psychologist,
  PsychologistProps,
  createFakePsychologist,
  createFakePsychologistAvailability,
} from '.'

const VALID_ID = Uuid.create('f9386f18-ebdd-4694-ad29-4247b3743b14').value as Uuid
const VALID_CREATED_AT = CreatedAt.create(new Date()).value as CreatedAt
const VALID_UPDATED_AT = UpdatedAt.create(new Date()).value as UpdatedAt

describe('Entity - Psychologist', () => {
  let props: PsychologistProps

  const name = PersonName.create('Dra. Ana').value as PersonName
  const email = Email.create('ana@example.com').value as Email
  const phone = Phone.create('5599999999999').value as Phone
  const password = Password.create('validpassword1').value as Password
  const crp = Crp.create('06/123456').value as Crp
  const avatar = ImageName.create('avatar.jpg').value as ImageName
  const specialties = [
    Specialty.create('Terapia Cognitivo-Comportamental').value as Specialty,
    Specialty.create('Ansiedade').value as Specialty,
  ]
  const pricePerSession = Currency.create(1800).value as Currency
  const availabilities = [createFakePsychologistAvailability()]
  const refreshToken = Jwt.create(
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE2NTI2NjI2MjIsImV4cCI6MTY1MjY2MzUyMiwic3ViIjoiZDFmNTk0MjUtMzA5Zi00YmJlLWFiNTItMGVhYWM2YzE3YWI1In0.fv5JLREzTZd5W8ufBDg3bojkhK6bPcY675KHKgU__yA'
  ).value as Jwt
  const walletId = Uuid.create('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa').value as Uuid

  beforeEach(() => {
    props = {
      name,
      email,
      phone,
      password,
      crp,
      avatar,
      bio: null,
      specialties,
      pricePerSession,
      availabilities,
      deletedAt: null,
      refreshToken,
      walletId,
    }
  })

  test('Constructor sem dados para a abstract entity', () => {
    const entity = Psychologist.create({
      id: null,
      props,
      createdAt: null,
      updatedAt: null,
    })

    expect(entity.id).toBeDefined()
    expect(entity.createdAt).toBeDefined()
    expect(entity.updatedAt).toBeDefined()
    expect(entity.name).toEqual(props.name.value)
    expect(entity.email).toEqual(props.email?.value ?? null)
    expect(entity.phone).toEqual(props.phone.value)
    expect(entity.password).toEqual(props.password.value)
    expect(entity.crp).toEqual(props.crp.value)
    expect(entity.avatar).toEqual(props.avatar?.value ?? null)
    expect(entity.bio).toEqual(props.bio?.value ?? null)
    expect(entity.specialties).toEqual(props.specialties.map((s) => s.value))
    expect(entity.pricePerSession).toEqual(props.pricePerSession.value)
    expect(entity.availabilities).toEqual(
      props.availabilities.map((availability) => availability.toPresentation())
    )
    expect(entity.refreshToken).toEqual(props.refreshToken?.value ?? null)
    expect(entity.walletId).toEqual(props.walletId.value)
  })

  test('Constructor com dados para a abstract entity', () => {
    const entity = Psychologist.create({
      props,
      id: VALID_ID,
      createdAt: VALID_CREATED_AT,
      updatedAt: VALID_UPDATED_AT,
    })

    expect(entity.id).toEqual(VALID_ID)
    expect(entity.createdAt).toEqual(VALID_CREATED_AT)
    expect(entity.updatedAt).toEqual(VALID_UPDATED_AT)
  })

  test('toPresentation', () => {
    const entity = createFakePsychologist()
    const result = entity.toPresentation()
    expect(result).toEqual({
      id: entity.id.value,
      name: entity.name,
      email: entity.email,
      phone: entity.phone,
      password: entity.password,
      crp: entity.crp,
      avatar: entity.avatar,
      bio: entity.bio,
      specialties: entity.specialties,
      pricePerSession: entity.pricePerSession,
      availabilities: entity.availabilities,
      refreshToken: entity.refreshToken,
      walletId: entity.walletId,
      createdAt: entity.createdAt.value.toISOString(),
      updatedAt: entity.updatedAt.value.toISOString(),
      deletedAt: entity.deletedAt?.value ?? null,
    })
  })

  test('changeRefreshToken', () => {
    const psychologist = createFakePsychologist()

    expect(psychologist.refreshToken).toEqual(null)

    const refreshToken = Jwt.create(
      'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE2NTI2NjI2MjIsImV4cCI6MTY1MjY2MzUyMiwic3ViIjoiZDFmNTk0MjUtMzA5Zi00YmJlLWFiNTItMGVhYWM2YzE3YWI1In0.fv5JLREzTZd5W8ufBDg3bojkhK6bPcY675KHKgU__yA'
    ).value as Jwt
    psychologist.changeRefreshToken(refreshToken)

    expect(psychologist.refreshToken).toEqual(refreshToken.value)
  })

  test('updateName', () => {
    const psychologist = createFakePsychologist({ name: 'Old Name' })

    const newName = PersonName.create('New Name').value as PersonName
    psychologist.updateName(newName)

    expect(psychologist.name).toEqual(newName.value)
  })

  test('updateEmail', () => {
    const psychologist = createFakePsychologist({ email: 'example@email.com' })

    const newEmail = Email.create('new_email@email.com').value as Email

    psychologist.updateEmail(newEmail)

    expect(psychologist.email).toEqual(newEmail.value)
  })

  test('updateCrp', () => {
    const psychologist = createFakePsychologist({ crp: '06/123456' })

    expect(psychologist.crp).toEqual('06/123456')

    const newCrp = Crp.create('06/654321').value as Crp
    psychologist.updateCrp(newCrp)

    expect(psychologist.crp).toEqual(newCrp.value)
  })

  test('updatePhone', () => {
    const psychologist = createFakePsychologist()

    const newPhone = Phone.create('5537996690461').value as Phone

    psychologist.updatePhone(newPhone)

    expect(psychologist.phone).toEqual(newPhone.value)
  })

  test('updateAvatar', () => {
    const psychologist = createFakePsychologist({ avatar: 'valid_avatar.png' })

    expect(psychologist.avatar).toEqual('valid_avatar.png')

    const newAvatar = ImageName.create('other_valid_avatar.png').value as ImageName
    psychologist.updateAvatar(newAvatar)

    expect(psychologist.avatar).toEqual(newAvatar.value)
  })

  test('updatePassword', () => {
    const psychologist = createFakePsychologist({ password: 'validPassword1' })

    expect(psychologist.password).toEqual('validPassword1')

    const newPassword = Password.create('otherPassword1').value as Password
    psychologist.updatePassword(newPassword)

    expect(psychologist.password).toEqual(newPassword.value)
  })

  test('updateAvailabilities', () => {
    const psychologist = createFakePsychologist()
    const newAvailabilities = [
      createFakePsychologistAvailability({ weekDay: 'friday', timeSlots: ['10:00'] }),
    ]

    psychologist.updateAvailabilities(newAvailabilities)

    expect(psychologist.availabilities[0].weekDay).toEqual('friday')
    expect(psychologist.availabilities[0].timeSlots[0]).toEqual('10:00')
  })

  test('delete', () => {
    const psychologist = createFakePsychologist()

    psychologist.delete()

    expect(psychologist.deletedAt).toBeDefined()
  })
})
