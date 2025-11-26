import {
  Uuid,
  ConfirmationCode,
  CreatedAt,
  ExpiresAt,
  Phone,
  UpdatedAt,
  ObjectiveType,
} from '@backend/shared/value-objects'
import { UserConfirmationCodeModel } from '@prisma/client'

import { UserConfirmationCode as UserConfirmationCodeEntity } from '../../../../domain/entities'

export class UserConfirmationCodeMapper {
  static toModel(
    userConfirmationCodeEntity: UserConfirmationCodeEntity
  ): UserConfirmationCodeModel {
    return {
      id: userConfirmationCodeEntity.id.value,
      phone: userConfirmationCodeEntity.phone,
      confirmationCode: userConfirmationCodeEntity.confirmationCode,
      objectiveType: userConfirmationCodeEntity.objectiveType,
      createdAt: userConfirmationCodeEntity.createdAt.value,
      updatedAt: userConfirmationCodeEntity.updatedAt.value,
      expiresAt: userConfirmationCodeEntity.expiresAt,
    }
  }

  static toDomain(
    userConfirmationCodeModel: UserConfirmationCodeModel
  ): UserConfirmationCodeEntity {
    const { id, phone, confirmationCode, createdAt, updatedAt, expiresAt, objectiveType } =
      userConfirmationCodeModel

    const phoneProps = Phone.create(phone).value as Phone
    const idProps = Uuid.create(id).value as Uuid
    const confirmationCodeProps = ConfirmationCode.create(confirmationCode)
      .value as ConfirmationCode
    const objectiveTypeProps = ObjectiveType.create(objectiveType).value as ObjectiveType
    const createdAtProps = CreatedAt.create(createdAt).value as CreatedAt
    const updatedAtProps = UpdatedAt.create(updatedAt).value as UpdatedAt
    const expiresAtProps = ExpiresAt.create(expiresAt).value as ExpiresAt

    const userConfirmationCode = UserConfirmationCodeEntity.create({
      props: {
        phone: phoneProps,
        confirmationCode: confirmationCodeProps,
        expiresAt: expiresAtProps,
        objectiveType: objectiveTypeProps,
      },
      id: idProps,
      createdAt: createdAtProps,
      updatedAt: updatedAtProps,
    })

    return userConfirmationCode
  }
}
