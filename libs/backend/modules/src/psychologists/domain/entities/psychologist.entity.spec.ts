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
} from '@backend/shared/value-objects'

import { Psychologist, PsychologistProps, createFakePsychologist } from '.'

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
      deletedAt: null,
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
      createdAt: entity.createdAt.value.toISOString(),
      updatedAt: entity.updatedAt.value.toISOString(),
      deletedAt: entity.deletedAt?.value ?? null,
    })
  })

  test('updates', () => {
    const entity = createFakePsychologist({
      bio: 'X',
      avatar: 'a.png',
      specialties: ['Ansiedade'],
      pricePerSession: 1000,
    })
    const newName = PersonName.create('Novo Nome').value as PersonName
    const newEmail = Email.create('nova@example.com').value as Email
    const newPhone = Phone.create('5537996690461').value as Phone
    const newAvatar = ImageName.create('b.png').value as ImageName
    const newBio = null
    const newSpecialties = [
      Specialty.create('TCC').value as Specialty,
      Specialty.create('Depressão').value as Specialty,
    ]
    const newPrice = Currency.create(2000).value as Currency

    entity.updateName(newName)
    entity.updateEmail(newEmail)
    entity.updatePhone(newPhone)
    entity.updateAvatar(newAvatar)
    entity.updateBio(newBio)
    entity.updateSpecialties(newSpecialties)
    entity.updatePricePerSession(newPrice)

    expect(entity.name).toBe(newName.value)
    expect(entity.email).toBe(newEmail.value)
    expect(entity.phone).toBe(newPhone.value)
    expect(entity.avatar).toBe(newAvatar.value)
    expect(entity.bio).toBeNull()
    expect(entity.specialties).toEqual(newSpecialties.map((s) => s.value))
    expect(entity.pricePerSession).toBe(newPrice.value)
  })
})
