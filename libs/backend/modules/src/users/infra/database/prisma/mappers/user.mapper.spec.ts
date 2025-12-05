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

import { User, createFakeUser } from '../../../../domain/entities'
import { UserMapper } from './user.mapper'

describe('Mapper - User', () => {
  test('toModel', async () => {
    const user = createFakeUser({ walletId: 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa' })

    const result = UserMapper.toModel(user)

    expect(result).toEqual({
      id: user.id.value,
      name: user.name,
      cpf: user.cpf,
      phone: user.phone,
      password: user.password,
      email: user.email,
      avatar: user.avatar,
      refreshToken: user.refreshToken,
      createdByUserId: user.createdByUserId,
      walletId: user.walletId,
      createdAt: user.createdAt.value,
      updatedAt: user.updatedAt.value,
      deletedAt: user.deletedAt?.value ?? null,
    })
  })

  test('toDomain', async () => {
    const user = UserMapper.toModel(
      createFakeUser({
        avatar: 'avatar.jpg',
        refreshToken:
          'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE2NTI2NjI2MjIsImV4cCI6MTY1MjY2MzUyMiwic3ViIjoiZDFmNTk0MjUtMzA5Zi00YmJlLWFiNTItMGVhYWM2YzE3YWI1In0.fv5JLREzTZd5W8ufBDg3bojkhK6bPcY675KHKgU__yA',
        walletId: 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
      })
    )

    let avatarProps = null
    if (user.avatar) avatarProps = ImageName.create(user.avatar).value as ImageName

    let refreshTokenProps = null
    if (user.refreshToken) {
      refreshTokenProps = Jwt.create(user.refreshToken).value as Jwt
    }

    let createdByUserIdProps = null
    if (user.createdByUserId) {
      createdByUserIdProps = Uuid.create(user.createdByUserId).value as Uuid
    }

    let emailProps = null
    if (user.email) {
      emailProps = Email.create(user.email).value as Email
    }

    let deletedAtProps = null
    if (user.deletedAt) {
      deletedAtProps = DeletedAt.create(user.deletedAt).value as DeletedAt
    }

    const walletIdProps = Uuid.create(user.walletId).value as Uuid

    const idProps = Uuid.create(user.id).value as Uuid
    const nameProps = PersonName.create(user.name).value as PersonName
    const cpfProps = Cpf.create(user.cpf).value as Cpf
    const phoneProps = Phone.create(user.phone).value as Phone
    const passwordProps = Password.create(user.password).value as Password
    const createdAtProps = CreatedAt.create(user.createdAt).value as CreatedAt
    const updatedAtProps = UpdatedAt.create(user.updatedAt).value as UpdatedAt

    const userEntity = User.create({
      props: {
        name: nameProps,
        cpf: cpfProps,
        phone: phoneProps,
        email: emailProps,
        password: passwordProps,
        avatar: avatarProps,
        refreshToken: refreshTokenProps,
        createdByUserId: createdByUserIdProps,
        walletId: walletIdProps,
        deletedAt: deletedAtProps,
      },
      id: idProps,
      createdAt: createdAtProps,
      updatedAt: updatedAtProps,
    })

    const result = UserMapper.toDomain(user)

    expect(result).toEqual(userEntity)
  })
})
