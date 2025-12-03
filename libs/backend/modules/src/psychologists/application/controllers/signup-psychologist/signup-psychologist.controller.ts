import {
  Controller,
  HttpRequest,
  HttpResponse,
  badRequest,
  created,
  unprocessableEntity,
} from '@backend/shared/application'
import {
  Crp,
  Currency,
  Description,
  Email,
  ImageName,
  ImageRotation,
  Password,
  PersonName,
  Phone,
  Specialty,
  ValueObjectValueInvalidError,
} from '@backend/shared/value-objects'

import {
  SignupPsychologistUseCaseOutput,
  SignupPsychologistUseCase,
} from '../../../domain/use-cases/signup-psychologist'

type SignupPsychologistControllerError = ValueObjectValueInvalidError

type SignupPsychologistModel =
  | SignupPsychologistControllerError
  | SignupPsychologistUseCaseOutput.Error
  | SignupPsychologistUseCaseOutput.Success

export class SignupPsychologistController implements Controller {
  constructor(private signupPsychologistUseCase: SignupPsychologistUseCase) {}

  async handle(httpRequest: HttpRequest): Promise<HttpResponse<SignupPsychologistModel>> {
    const {
      name,
      crp,
      email,
      phone,
      bio,
      pricePerSession,
      specialtiesInput,
      specialties: specialtiesBody,
      password,
    } = httpRequest.body
    const avatarFile = httpRequest.file?.filename as string
    const rotation = httpRequest.query?.rotation

    const nameOrError = PersonName.create(name)
    const crpOrError = Crp.create(crp)
    const phoneOrError = Phone.create(phone)
    const pricePerSessionOrError = Currency.create(Number(pricePerSession))
    const passwordOrError = Password.create(password)

    if (nameOrError.isLeft()) return unprocessableEntity(nameOrError.value)
    if (crpOrError.isLeft()) return unprocessableEntity(crpOrError.value)
    if (phoneOrError.isLeft()) return unprocessableEntity(phoneOrError.value)
    if (pricePerSessionOrError.isLeft()) return unprocessableEntity(pricePerSessionOrError.value)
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

    let bioOrNull = null
    if (bio) {
      const bioOrError = Description.create(bio)
      if (bioOrError.isLeft()) return unprocessableEntity(bioOrError.value)

      bioOrNull = bioOrError.value
    }

    let specialtiesArray: string[] = []
    const specialties: Specialty[] = []
    const specialtiesPayload = specialtiesInput ?? specialtiesBody
    if (specialtiesPayload) {
      specialtiesArray = Array.isArray(specialtiesPayload)
        ? specialtiesPayload
        : String(specialtiesPayload).split(',')

      for (const specialty of specialtiesArray) {
        const specialtyOrError = Specialty.create(specialty)
        if (specialtyOrError.isLeft()) return unprocessableEntity(specialtyOrError.value)

        specialties.push(specialtyOrError.value)
      }
    }

    const result = await this.signupPsychologistUseCase.execute({
      name: nameOrError.value,
      crp: crpOrError.value,
      phone: phoneOrError.value,
      avatarFile: avatarOrNull,
      avatarRotation: imageRotationOrNull,
      email: emailOrNull,
      bio: bioOrNull,
      pricePerSession: pricePerSessionOrError.value,
      specialties,
      password: passwordOrError.value,
    })

    if (result.isLeft()) return badRequest(result.value)

    return created(result.value)
  }
}
