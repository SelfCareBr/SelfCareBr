import { Either, left, right } from '@backend/shared/contracts'
import { NotFoundError, ExpiredConfirmationCodeError, ListOfEntities } from '@backend/shared/errors'
import { ConfirmationCode, ExpiresAt, ObjectiveType, Phone } from '@backend/shared/value-objects'

import { PsychologistConfirmationCodesRepositoryInterface } from '../../contracts/database/repositories'
import { PsychologistConfirmationCode } from '../../entities'

type ServiceCheckInput = { confirmationCode: ConfirmationCode; phone: Phone }

export type IsValidOutputError = NotFoundError | ExpiredConfirmationCodeError

type Input = {
  phone: Phone
  objectiveType: ObjectiveType
}

export class ConfirmationCodesPsychologistService {
  constructor(
    private psychologistConfirmationCodesRepository: PsychologistConfirmationCodesRepositoryInterface
  ) {}

  public async create(input: Input): Promise<PsychologistConfirmationCode> {
    await this.invalidateOldConfirmationCodes(input.phone)

    const expiresAt = new Date()
    expiresAt.setUTCMinutes(expiresAt.getUTCMinutes() + 3)

    const confirmationCodeProps = ConfirmationCode.create(ConfirmationCode.generateRandomCode())
      .value as ConfirmationCode
    const expiresAtProps = ExpiresAt.create(expiresAt).value as ExpiresAt

    const psychologistConfirmationCode = PsychologistConfirmationCode.create({
      props: {
        phone: input.phone,
        confirmationCode: confirmationCodeProps,
        objectiveType: input.objectiveType,
        expiresAt: expiresAtProps,
      },
      id: null,
      createdAt: null,
      updatedAt: null,
    })

    return psychologistConfirmationCode
  }

  public async check(
    input: ServiceCheckInput
  ): Promise<Either<IsValidOutputError, PsychologistConfirmationCode>> {
    const psychologistConfirmationCode =
      await this.psychologistConfirmationCodesRepository.findUnique({
        confirmationCode: input.confirmationCode,
        phone: input.phone,
      })

    if (!psychologistConfirmationCode) {
      return left(new NotFoundError(ListOfEntities.PSYCHOLOGIST_CONFIRMATION_CODE))
    }

    if (psychologistConfirmationCode.isExpired) {
      return left(new ExpiredConfirmationCodeError())
    }

    await this.invalidateOldConfirmationCodes(input.phone)

    return right(psychologistConfirmationCode)
  }

  private async invalidateOldConfirmationCodes(phone: Phone) {
    await this.psychologistConfirmationCodesRepository.deleteManyBy({
      phone: phone,
    })
  }
}
