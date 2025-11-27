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
  PersonName,
  Phone,
  Specialty,
  ValueObjectValueInvalidError,
} from '@backend/shared/value-objects'

import {
  CreatePsychologistUseCaseOutput,
  CreatePsychologistUseCase,
} from '../../../domain/use-cases/create-psychologist'

type CreatePsychologistControllerError = ValueObjectValueInvalidError

type CreatePsychologistModel =
  | CreatePsychologistControllerError
  | CreatePsychologistUseCaseOutput.Error
  | CreatePsychologistUseCaseOutput.Success

export class CreatePsychologistController implements Controller {
  constructor(private createPsychologistUseCase: CreatePsychologistUseCase) {}

  async handle(httpRequest: HttpRequest): Promise<HttpResponse<CreatePsychologistModel>> {
    const { name, crp, email, phone, bio, pricePerSession, specialtiesInput } = httpRequest.body
    const avatarFile = httpRequest.file?.filename as string
    const rotation = httpRequest.query?.rotation

    const nameOrError = PersonName.create(name)
    const crpOrError = Crp.create(crp)
    const phoneOrError = Phone.create(phone)
    const pricePerSessionOrError = Currency.create(Number(pricePerSession))

    if (nameOrError.isLeft()) return unprocessableEntity(nameOrError.value)
    if (crpOrError.isLeft()) return unprocessableEntity(crpOrError.value)
    if (phoneOrError.isLeft()) return unprocessableEntity(phoneOrError.value)
    if (pricePerSessionOrError.isLeft()) return unprocessableEntity(pricePerSessionOrError.value)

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
    if (specialtiesInput) {
      specialtiesArray = Array.isArray(specialtiesInput)
        ? specialtiesInput
        : specialtiesInput.split(',')

      for (const specialty of specialtiesArray) {
        const specialtyOrError = Specialty.create(specialty)
        if (specialtyOrError.isLeft()) return unprocessableEntity(specialtyOrError.value)

        specialties.push(specialtyOrError.value)
      }
    }

    const result = await this.createPsychologistUseCase.execute({
      name: nameOrError.value,
      crp: crpOrError.value,
      phone: phoneOrError.value,
      avatarFile: avatarOrNull,
      avatarRotation: imageRotationOrNull,
      email: emailOrNull,
      bio: bioOrNull,
      pricePerSession: pricePerSessionOrError.value,
      specialties,
    })

    if (result.isLeft()) return badRequest(result.value)

    return created(result.value)
  }
}
