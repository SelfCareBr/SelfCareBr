import {
  Controller,
  HttpRequest,
  HttpResponse,
  badRequest,
  created,
  unprocessableEntity,
} from '@backend/shared/application'
import {
  Cpf,
  Email,
  ImageName,
  ImageRotation,
  PersonName,
  Phone,
  Uuid,
  ValueObjectValueInvalidError,
} from '@backend/shared/value-objects'

import { CreateUserUseCaseOutput, CreateUserUseCase } from '../../../domain/use-cases/create-user'

type CreateUserControllerError = ValueObjectValueInvalidError

type CreateUserModel =
  | CreateUserControllerError
  | CreateUserUseCaseOutput.Error
  | CreateUserUseCaseOutput.Success

export class CreateUserController implements Controller {
  constructor(private createUserUseCase: CreateUserUseCase) {}

  async handle(httpRequest: HttpRequest): Promise<HttpResponse<CreateUserModel>> {
    const creatorId = httpRequest.user?.id as Uuid
    const { name, cpf, email, phone } = httpRequest.body
    const avatarFile = httpRequest.file?.filename as string
    const rotation = httpRequest.query?.rotation

    const nameOrError = PersonName.create(name)
    const cpfOrError = Cpf.create(cpf)
    const phoneOrError = Phone.create(phone)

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

    let imageRotationOrNull = null
    if (rotation) {
      const imageRotationOrError = ImageRotation.create(Number(rotation))
      if (imageRotationOrError.isLeft()) return unprocessableEntity(imageRotationOrError.value)

      imageRotationOrNull = imageRotationOrError.value
    }

    const result = await this.createUserUseCase.execute({
      creatorId,
      name: nameOrError.value,
      cpf: cpfOrError.value,
      phone: phoneOrError.value,
      avatarFile: avatarOrNull,
      avatarRotation: imageRotationOrNull,
      email: emailOrNull,
    })

    if (result.isLeft()) return badRequest(result.value)

    return created(result.value)
  }
}
