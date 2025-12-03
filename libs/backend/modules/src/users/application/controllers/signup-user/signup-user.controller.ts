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
  Password,
  PersonName,
  Phone,
  ValueObjectValueInvalidError,
} from '@backend/shared/value-objects'

import { SignupUserUseCaseOutput, SignupUserUseCase } from '../../../domain/use-cases/signup-user'

type SignupUserControllerError = ValueObjectValueInvalidError

type SignupUserModel =
  | SignupUserControllerError
  | SignupUserUseCaseOutput.Error
  | SignupUserUseCaseOutput.Success

export class SignupUserController implements Controller {
  constructor(private signupUserUseCase: SignupUserUseCase) {}

  async handle(httpRequest: HttpRequest): Promise<HttpResponse<SignupUserModel>> {
    const { name, cpf, email, phone, password } = httpRequest.body
    const avatarFile = httpRequest.file?.filename as string
    const rotation = httpRequest.query?.rotation

    const nameOrError = PersonName.create(name)
    const cpfOrError = Cpf.create(cpf)
    const phoneOrError = Phone.create(phone)
    const passwordOrError = Password.create(password)

    console.log(phone)

    if (nameOrError.isLeft()) return unprocessableEntity(nameOrError.value)
    if (cpfOrError.isLeft()) return unprocessableEntity(cpfOrError.value)
    if (phoneOrError.isLeft()) return unprocessableEntity(phoneOrError.value)
    if (passwordOrError.isLeft()) return unprocessableEntity(passwordOrError.value)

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

    const result = await this.signupUserUseCase.execute({
      name: nameOrError.value,
      cpf: cpfOrError.value,
      phone: phoneOrError.value,
      avatarFile: avatarOrNull,
      avatarRotation: imageRotationOrNull,
      email: emailOrNull,
      password: passwordOrError.value,
    })

    if (result.isLeft()) return badRequest(result.value)

    return created(result.value)
  }
}
