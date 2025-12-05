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
  Crp,
  Specialty,
  UpdatedAt,
  Currency,
  Jwt,
} from '@backend/shared/value-objects'
import { PsychologistAvailabilityModel, PsychologistModel } from '@prisma/client'

import { Psychologist as PsychologistEntity } from '../../../../domain/entities'
import { PsychologistAvailabilityMapper } from './psychologist-availability.mapper'

export type PsychologistWithAvailabilitiesModel = PsychologistModel & {
  availabilities: PsychologistAvailabilityModel[]
}

export class PsychologistMapper {
  static toModel(entity: PsychologistEntity): PsychologistWithAvailabilitiesModel {
    const availabilities = entity.props.availabilities.map((availability) =>
      PsychologistAvailabilityMapper.toModel({
        psychologistAvailabilityEntity: availability,
        psychologistId: entity.id,
      })
    )

    return {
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
      walletId: entity.walletId,
      createdAt: entity.createdAt.value,
      updatedAt: entity.updatedAt.value,
      deletedAt: entity.deletedAt?.value ?? null,
      availabilities,
    }
  }

  static toDomain(model: PsychologistWithAvailabilitiesModel): PsychologistEntity {
    const {
      id,
      name,
      email,
      phone,
      password,
      crp,
      avatar,
      bio,
      specialties,
      pricePerSession,
      createdAt,
      updatedAt,
      deletedAt,
      refreshToken,
      walletId,
      availabilities,
    } = model

    const idProps = Uuid.create(id).value as Uuid
    const nameProps = PersonName.create(name).value as PersonName
    const phoneProps = Phone.create(phone).value as Phone
    const passwordProps = Password.create(password).value as Password
    const crpProps = Crp.create(crp).value as Crp
    const createdAtProps = CreatedAt.create(createdAt).value as CreatedAt
    const updatedAtProps = UpdatedAt.create(updatedAt).value as UpdatedAt
    const priceProps = Currency.create(pricePerSession).value as Currency
    const specialtiesProps = specialties.map((s) => Specialty.create(s).value as Specialty)

    let avatarProps = null
    if (avatar) avatarProps = ImageName.create(avatar).value as ImageName

    let bioProps = null
    if (bio) bioProps = Description.create(bio).value as Description

    let emailProps = null
    if (email) emailProps = Email.create(email).value as Email

    let deletedAtProps = null
    if (deletedAt) deletedAtProps = DeletedAt.create(deletedAt).value as DeletedAt

    let refreshTokenProps = null
    if (refreshToken) refreshTokenProps = Jwt.create(refreshToken).value as Jwt

    const availabilitiesProps = availabilities.map((availability) =>
      PsychologistAvailabilityMapper.toDomain(availability)
    )

    const walletIdProps = Uuid.create(walletId).value as Uuid

    return PsychologistEntity.create({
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
        availabilities: availabilitiesProps,
        deletedAt: deletedAtProps,
        refreshToken: refreshTokenProps,
        walletId: walletIdProps,
      },
      id: idProps,
      createdAt: createdAtProps,
      updatedAt: updatedAtProps,
    })
  }
}
