import { Either, left, right } from '@backend/shared/contracts'
import { NotFoundError, ExpiredConfirmationCodeError, ListOfEntities } from '@backend/shared/errors'
import { ConfirmationCode, ExpiresAt, ObjectiveType, Phone } from '@backend/shared/value-objects'

import { UserConfirmationCodesRepositoryInterface } from '../../contracts/database/repositories'
import { UserConfirmationCode } from '../../entities'

type ServiceCheckInput = { confirmationCode: ConfirmationCode; phone: Phone }

export type IsValidOutputError = NotFoundError | ExpiredConfirmationCodeError

type Input = {
  phone: Phone
  objectiveType: ObjectiveType
}

export class ConfirmationCodesUserService {
  constructor(private userConfirmationCodesRepository: UserConfirmationCodesRepositoryInterface) {}

  public async create(input: Input): Promise<UserConfirmationCode> {
    await this.invalidateOldConfirmationCodes(input.phone)

    const expiresAt = new Date()
    expiresAt.setUTCMinutes(expiresAt.getUTCMinutes() + 3)

    const confirmationCodeProps = ConfirmationCode.create(ConfirmationCode.generateRandomCode())
      .value as ConfirmationCode
    const expiresAtProps = ExpiresAt.create(expiresAt).value as ExpiresAt

    const userConfirmationCode = UserConfirmationCode.create({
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

    return userConfirmationCode
  }

  public async check(
    input: ServiceCheckInput
  ): Promise<Either<IsValidOutputError, UserConfirmationCode>> {
    const userConfirmationCode = await this.userConfirmationCodesRepository.findUnique({
      confirmationCode: input.confirmationCode,
      phone: input.phone,
    })

    if (!userConfirmationCode) {
      return left(new NotFoundError(ListOfEntities.USER_CONFIRMATION_CODE))
    }

    if (userConfirmationCode.isExpired) {
      return left(new ExpiredConfirmationCodeError())
    }

    await this.invalidateOldConfirmationCodes(input.phone)

    return right(userConfirmationCode)
  }

  private async invalidateOldConfirmationCodes(phone: Phone) {
    await this.userConfirmationCodesRepository.deleteManyBy({
      phone: phone,
    })
  }
}
