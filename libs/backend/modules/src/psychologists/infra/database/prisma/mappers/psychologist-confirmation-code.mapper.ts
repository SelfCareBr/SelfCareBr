import {
  Uuid,
  ConfirmationCode,
  CreatedAt,
  ExpiresAt,
  Phone,
  UpdatedAt,
  ObjectiveType,
} from '@backend/shared/value-objects'
import { PsychologistConfirmationCodeModel } from '@prisma/client'

import { PsychologistConfirmationCode as PsychologistConfirmationCodeEntity } from '../../../../domain/entities'

export class PsychologistConfirmationCodeMapper {
  static toModel(
    psychologistConfirmationCodeEntity: PsychologistConfirmationCodeEntity
  ): PsychologistConfirmationCodeModel {
    return {
      id: psychologistConfirmationCodeEntity.id.value,
      phone: psychologistConfirmationCodeEntity.phone,
      confirmationCode: psychologistConfirmationCodeEntity.confirmationCode,
      objectiveType: psychologistConfirmationCodeEntity.objectiveType,
      createdAt: psychologistConfirmationCodeEntity.createdAt.value,
      updatedAt: psychologistConfirmationCodeEntity.updatedAt.value,
      expiresAt: psychologistConfirmationCodeEntity.expiresAt,
    }
  }

  static toDomain(
    psychologistConfirmationCodeModel: PsychologistConfirmationCodeModel
  ): PsychologistConfirmationCodeEntity {
    const { id, phone, confirmationCode, createdAt, updatedAt, expiresAt, objectiveType } =
      psychologistConfirmationCodeModel

    const phoneProps = Phone.create(phone).value as Phone
    const idProps = Uuid.create(id).value as Uuid
    const confirmationCodeProps = ConfirmationCode.create(confirmationCode)
      .value as ConfirmationCode
    const objectiveTypeProps = ObjectiveType.create(objectiveType).value as ObjectiveType
    const createdAtProps = CreatedAt.create(createdAt).value as CreatedAt
    const updatedAtProps = UpdatedAt.create(updatedAt).value as UpdatedAt
    const expiresAtProps = ExpiresAt.create(expiresAt).value as ExpiresAt

    const psychologistConfirmationCode = PsychologistConfirmationCodeEntity.create({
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

    return psychologistConfirmationCode
  }
}
