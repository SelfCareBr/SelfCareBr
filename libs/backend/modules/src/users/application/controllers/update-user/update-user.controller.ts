import {
  Controller,
  HttpRequest,
  HttpResponse,
  badRequest,
  ok,
  unprocessableEntity,
} from '@backend/shared/application'
import {
  Cpf,
  Email,
  ImageName,
  PersonName,
  Phone,
  Uuid,
  ValueObjectValueInvalidError,
} from '@backend/shared/value-objects'

import { UpdateUserUseCaseOutput, UpdateUserUseCase } from '../../../domain/use-cases/update-user'

type UpdateUserControllerError = ValueObjectValueInvalidError

type UpdateUserModel =
  | UpdateUserControllerError
  | UpdateUserUseCaseOutput.Error
  | UpdateUserUseCaseOutput.Success

export class UpdateUserController implements Controller {
  constructor(private updateUserUseCase: UpdateUserUseCase) {}

  async handle(httpRequest: HttpRequest): Promise<HttpResponse<UpdateUserModel>> {
    const { name, cpf, email, phone } = httpRequest.body
    const userId = httpRequest?.params?.userId
    const avatarFile = httpRequest.file?.filename as string

    const userIdOrError = Uuid.create(userId)
    const nameOrError = PersonName.create(name)
    const cpfOrError = Cpf.create(cpf)
    const phoneOrError = Phone.create(phone)

    if (userIdOrError.isLeft()) return unprocessableEntity(userIdOrError.value)
    if (nameOrError.isLeft()) return unprocessableEntity(nameOrError.value)
    if (cpfOrError.isLeft()) return unprocessableEntity(cpfOrError.value)
    if (phoneOrError.isLeft()) return unprocessableEntity(phoneOrError.value)

    let emailOrNull = null
    if (email) {
      const emailOrError = Email.create(email)
      if (emailOrError.isLeft()) return unprocessableEntity(emailOrError.value)

      emailOrNull = emailOrError.value
    }
    let avatarOrNull = null
    if (avatarFile) {
      const avatarOrError = ImageName.create(avatarFile)
      if (avatarOrError.isLeft()) return unprocessableEntity(avatarOrError.value)

      avatarOrNull = avatarOrError.value
    }

    const result = await this.updateUserUseCase.execute({
      userId: userIdOrError.value,
      name: nameOrError.value,
      cpf: cpfOrError.value,
      phone: phoneOrError.value,
      avatarFile: avatarOrNull,
      email: emailOrNull,
    })

    if (result.isLeft()) return badRequest(result.value)

    return ok(result.value)
  }
}
