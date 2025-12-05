import { appConfig } from '@backend/shared/config'
import { JsonWebTokenJwtProvider } from '@backend/shared/providers'
import { randomUUID } from 'node:crypto'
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

import { Psychologist, PsychologistAvailability } from '.'

type PsychologistOverrides = {
  id?: string
  name?: string
  email?: string | null
  phone?: string
  password?: string
  crp?: string
  avatar?: string | null
  bio?: string | null
  specialties?: string[]
  pricePerSession?: number
  availabilities?: PsychologistAvailability[]
  refreshToken?: string | null
  walletId?: string
  createdAt?: Date
  updatedAt?: Date
  deletedAt?: Date | null
}

function generateUniquePhone(): string {
  const ddd = 37
  const suffix = Math.floor(10000000 + Math.random() * 89999999) // 8 digits
  return `55${ddd}9${suffix}`
}

function generateUniqueCrp(): string {
  const prefix = Math.floor(Math.random() * 100)
  const suffix = Math.floor(100000 + Math.random() * 900000)
  return `${String(prefix).padStart(2, '0')}/${suffix}`
}

function generateUniqueEmail(): string {
  const unique = `${Date.now()}${Math.random().toString(36).slice(2, 8)}`
  return `psychologist+${unique}@example.com`
}

export function createFakePsychologist(overrides?: PsychologistOverrides) {
  const id = overrides?.id ?? null
  const name = overrides?.name ?? 'Dra Psicóloga'
  const email = overrides?.email ?? generateUniqueEmail()
  const phone = overrides?.phone ?? generateUniquePhone()
  const password = overrides?.password ?? 'hashed-validpassword1'
  const crp = overrides?.crp ?? generateUniqueCrp()
  const avatar = overrides?.avatar ?? null
  const bio = overrides?.bio ?? 'Psicóloga com experiência em TCC.'
  const specialties = overrides?.specialties ?? ['Terapia Cognitivo-Comportamental', 'Ansiedade']
  const pricePerSession = overrides?.pricePerSession ?? 1500
  const availabilities = overrides?.availabilities ?? []
  const refreshToken = overrides?.refreshToken ?? null
  const walletId = overrides?.walletId ?? randomUUID()
  const createdAt = overrides?.createdAt ?? null
  const updatedAt = overrides?.updatedAt ?? null
  const deletedAt = overrides?.deletedAt ?? null

  let idProps = null
  if (id) idProps = Uuid.create(id).value as Uuid

  let emailProps = null
  if (email) emailProps = Email.create(email).value as Email

  let avatarProps = null
  if (avatar) avatarProps = ImageName.create(avatar).value as ImageName

  let bioProps = null
  if (bio) bioProps = Description.create(bio).value as Description

  let createdAtProps = null
  if (createdAt) createdAtProps = CreatedAt.create(createdAt).value as CreatedAt

  let updatedAtProps = null
  if (updatedAt) updatedAtProps = UpdatedAt.create(updatedAt).value as UpdatedAt

  let deletedAtProps = null
  if (deletedAt) deletedAtProps = DeletedAt.create(deletedAt).value as DeletedAt

  let refreshTokenProps = null
  if (refreshToken) refreshTokenProps = Jwt.create(refreshToken).value as Jwt

  const walletIdProps = Uuid.create(walletId).value as Uuid

  const nameProps = PersonName.create(name).value as PersonName
  const phoneProps = Phone.create(phone).value as Phone
  const passwordProps = Password.create(password).value as Password
  const crpProps = Crp.create(crp).value as Crp
  const specialtiesProps = specialties.map((s) => Specialty.create(s).value as Specialty)
  const priceProps = Currency.create(pricePerSession).value as Currency
  const availabilitiesProps = availabilities

  const psychologist = Psychologist.create({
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

  return psychologist
}

export function createAuthenticatedFakePsychologist(overrides?: PsychologistOverrides) {
  const psychologist = createFakePsychologist(overrides)

  const jwtProvider = new JsonWebTokenJwtProvider()
  const accessToken = jwtProvider.create(
    {
      subject: psychologist.id.value,
      expiresIn: appConfig.jwt.psychologist.accessToken.expiresIn,
      payload: {
        isActivated: true,
      },
    },
    appConfig.jwt.psychologist.accessToken.secret
  )

  return {
    psychologist,
    accessToken,
  }
}
