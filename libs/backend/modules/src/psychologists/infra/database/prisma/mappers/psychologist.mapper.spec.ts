import {
  CreatedAt,
  DeletedAt,
  Description,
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

import { createFakePsychologist, Psychologist } from '../../../../domain/entities'
import { PsychologistMapper } from './psychologist.mapper'

describe('Mapper - Psychologist', () => {
  test('toModel', () => {
    const entity = createFakePsychologist({
      avatar: 'avatar.jpg',
      bio: 'Bio',
      specialties: ['TCC', 'Ansiedade'],
      pricePerSession: 2000,
    })

    const result = PsychologistMapper.toModel(entity)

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
      refreshToken: entity.refreshToken,
      createdAt: entity.createdAt.value,
      updatedAt: entity.updatedAt.value,
      deletedAt: entity.deletedAt?.value ?? null,
    })
  })

  test('toDomain', () => {
    const model = PsychologistMapper.toModel(
      createFakePsychologist({
        avatar: 'avatar.jpg',
        bio: 'Bio',
        specialties: ['TCC', 'Ansiedade'],
        pricePerSession: 2200,
      })
    )

    const idProps = Uuid.create(model.id).value as Uuid
    const nameProps = PersonName.create(model.name).value as PersonName
    const phoneProps = Phone.create(model.phone).value as Phone
    const passwordProps = Password.create(model.password).value as Password
    const crpProps = Crp.create(model.crp).value as Crp
    const createdAtProps = CreatedAt.create(model.createdAt).value as CreatedAt
    const updatedAtProps = UpdatedAt.create(model.updatedAt).value as UpdatedAt
    const priceProps = Currency.create(model.pricePerSession).value as Currency
    const specialtiesProps = model.specialties.map((s) => Specialty.create(s).value as Specialty)

    let avatarProps = null
    if (model.avatar) avatarProps = ImageName.create(model.avatar).value as ImageName

    let bioProps = null
    if (model.bio) bioProps = Description.create(model.bio).value as Description

    let emailProps = null
    if (model.email) emailProps = Email.create(model.email).value as Email

    let deletedAtProps = null
    if (model.deletedAt) deletedAtProps = DeletedAt.create(model.deletedAt).value as DeletedAt

    let refreshTokenProps = null
    if (model.refreshToken) refreshTokenProps = Jwt.create(model.refreshToken).value as Jwt

    const expected = Psychologist.create({
      props: {
        name: nameProps,
        email: emailProps,
        phone: phoneProps,
        password: passwordProps,
        crp: crpProps,
        avatar: avatarProps,
        bio: bioProps,
        specialties: specialtiesProps,
        pricePerSession: priceProps,
        deletedAt: deletedAtProps,
        refreshToken: refreshTokenProps,
      },
      id: idProps,
      createdAt: createdAtProps,
      updatedAt: updatedAtProps,
    })

    const result = PsychologistMapper.toDomain(model)
    expect(result).toEqual(expected)
  })
})
