import { appConfig } from '@backend/shared/config'
import { JsonWebTokenJwtProvider } from '@backend/shared/providers'
import {
  Cpf,
  CreatedAt,
  DeletedAt,
  Email,
  ImageName,
  Jwt,
  Password,
  PersonName,
  Phone,
  UpdatedAt,
  Uuid,
} from '@backend/shared/value-objects'
import { randomUUID } from 'node:crypto'

import { User } from '.'

type UserOverrides = {
  id?: string
  name?: string
  cpf?: string
  phone?: string
  password?: string
  email?: string | null
  avatar?: string | null
  refreshToken?: string | null
  createdByUserId?: string | null
  walletId?: string
  createdAt?: Date
  updatedAt?: Date
  deletedAt?: Date
}

function generateValidCpf(): string {
  const random = () => Math.floor(Math.random() * 9)
  const n: number[] = Array.from({ length: 9 }, () => random())
  const calcDigit = (nums: number[], factorStart: number) => {
    let sum = 0
    for (let i = 0; i < nums.length; i++) sum += nums[i] * (factorStart - i)
    const mod = sum % 11
    return mod < 2 ? 0 : 11 - mod
  }
  const d1 = calcDigit(n, 10)
  const d2 = calcDigit([...n, d1], 11)
  const digits = [...n, d1, d2].join('')
  return `${digits.substring(0, 3)}.${digits.substring(3, 6)}.${digits.substring(6, 9)}-${digits.substring(9)}`
}

function generateUniquePhone(): string {
  const ddd = 37
  const suffix = Math.floor(10000000 + Math.random() * 89999999) // 8 digits
  return `55${ddd}9${suffix}`
}

export function createFakeUser(overrides?: UserOverrides) {
  const id = overrides?.id ?? null
  const name = overrides?.name ?? 'Fake User'
  const cpf = overrides?.cpf ?? generateValidCpf()
  const password = overrides?.password ?? 'hashed-validpassword1'
  const phone = overrides?.phone ?? generateUniquePhone()
  const email = overrides?.email ?? null
  const avatar = overrides?.avatar ?? null
  const refreshToken = overrides?.refreshToken ?? null
  const createdByUserId = overrides?.createdByUserId ?? null
  const walletId = overrides?.walletId ?? randomUUID()
  const createdAt = overrides?.createdAt ?? null
  const updatedAt = overrides?.updatedAt ?? null
  const deletedAt = overrides?.deletedAt ?? null

  const nameProps = PersonName.create(name).value as PersonName
  const cpfProps = Cpf.create(cpf).value as Cpf
  const passwordProps = Password.create(password).value as Password
  const phoneProps = Phone.create(phone).value as Phone

  let idProps = null
  if (id) idProps = Uuid.create(id).value as Uuid

  let avatarProps = null
  if (avatar) avatarProps = ImageName.create(avatar).value as ImageName

  let emailProps = null
  if (email) emailProps = Email.create(email).value as Email

  let refreshTokenProps = null
  if (refreshToken) refreshTokenProps = Jwt.create(refreshToken).value as Jwt

  let createdByUserIdProps = null
  if (createdByUserId) createdByUserIdProps = Uuid.create(createdByUserId).value as Uuid

  const walletIdProps = Uuid.create(walletId).value as Uuid

  let createdAtProps = null
  if (createdAt) createdAtProps = CreatedAt.create(createdAt).value as CreatedAt

  let updatedAtProps = null
  if (updatedAt) updatedAtProps = UpdatedAt.create(updatedAt).value as UpdatedAt

  let deletedAtProps = null
  if (deletedAt) deletedAtProps = DeletedAt.create(deletedAt).value as DeletedAt

  const user = User.create({
    props: {
      name: nameProps,
      cpf: cpfProps,
      phone: phoneProps,
      password: passwordProps,
      avatar: avatarProps,
      refreshToken: refreshTokenProps,
      createdByUserId: createdByUserIdProps,
      walletId: walletIdProps,
      email: emailProps,
      deletedAt: deletedAtProps,
    },
    id: idProps,
    createdAt: createdAtProps,
    updatedAt: updatedAtProps,
  })

  return user
}

export function createAuthenticatedFakeUser(overrides?: UserOverrides) {
  const user = createFakeUser(overrides)

  const jwtProvider = new JsonWebTokenJwtProvider()
  const accessToken = jwtProvider.create(
    {
      subject: user.id.value,
      expiresIn: appConfig.jwt.user.accessToken.expiresIn,
      payload: {
        isActivated: true,
      },
    },
    appConfig.jwt.user.accessToken.secret
  )

  return {
    user,
    accessToken,
  }
}
