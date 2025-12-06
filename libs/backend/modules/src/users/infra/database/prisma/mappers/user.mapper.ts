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
import { UserModel } from '@prisma/client'

import { User as UserEntity } from '../../../../domain/entities'

export class UserMapper {
  static toModel(userEntity: UserEntity): UserModel {
    return {
      id: userEntity.id.value,
      name: userEntity.name,
      cpf: userEntity.cpf,
      phone: userEntity.phone,
      password: userEntity.password,
      avatar: userEntity.avatar,
      refreshToken: userEntity.refreshToken,
      createdByUserId: userEntity.createdByUserId,
      walletId: userEntity.walletId,
      email: userEntity.email,
      createdAt: userEntity.createdAt.value,
      updatedAt: userEntity.updatedAt.value,
      deletedAt: userEntity.deletedAt?.value ?? null,
    }
  }

  static toDomain(userModel: UserModel): UserEntity {
    const {
      id,
      name,
      cpf,
      password,
      email,
      avatar,
      refreshToken,
      createdByUserId,
      createdAt,
      updatedAt,
      phone,
      deletedAt,
    } = userModel

    let avatarProps = null
    if (avatar) avatarProps = ImageName.create(avatar).value as ImageName

    let refreshTokenProps = null
    if (refreshToken) {
      refreshTokenProps = Jwt.create(refreshToken).value as Jwt
    }

    let createdByUserIdProps = null
    if (createdByUserId) {
      createdByUserIdProps = Uuid.create(createdByUserId).value as Uuid
    }

    let emailProps = null
    if (email) {
      emailProps = Email.create(email).value as Email
    }

    let deletedAtProps = null
    if (deletedAt) {
      deletedAtProps = DeletedAt.create(deletedAt).value as DeletedAt
    }

    const walletIdProps = Uuid.create(userModel.walletId).value as Uuid

    const idProps = Uuid.create(id).value as Uuid
    const nameProps = PersonName.create(name).value as PersonName
    const cpfProps = Cpf.create(cpf).value as Cpf
    const phoneProps = Phone.create(phone).value as Phone
    const passwordProps = Password.create(password).value as Password
    const createdAtProps = CreatedAt.create(createdAt).value as CreatedAt
    const updatedAtProps = UpdatedAt.create(updatedAt).value as UpdatedAt

    const user = UserEntity.create({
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

    return user
  }
}
