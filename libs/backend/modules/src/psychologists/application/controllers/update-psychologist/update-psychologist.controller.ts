import {
  Controller,
  HttpRequest,
  HttpResponse,
  badRequest,
  ok,
  unprocessableEntity,
} from '@backend/shared/application'
import {
  Crp,
  Currency,
  Description,
  Email,
  ImageName,
  PersonName,
  Phone,
  Specialty,
  Uuid,
  ValueObjectValueInvalidError,
} from '@backend/shared/value-objects'

import {
  UpdatePsychologistUseCaseOutput,
  UpdatePsychologistUseCase,
} from '../../../domain/use-cases/update-psychologist'

type UpdatePsychologistControllerError = ValueObjectValueInvalidError

type UpdatePsychologistModel =
  | UpdatePsychologistControllerError
  | UpdatePsychologistUseCaseOutput.Error
  | UpdatePsychologistUseCaseOutput.Success

export class UpdatePsychologistController implements Controller {
  constructor(private updatePsychologistUseCase: UpdatePsychologistUseCase) {}

  async handle(httpRequest: HttpRequest): Promise<HttpResponse<UpdatePsychologistModel>> {
    const { name, crp, email, phone, bio, pricePerSession, specialtiesInput } = httpRequest.body
    const psychologistId = httpRequest?.params?.psychologistId
    const avatarFile = httpRequest.file?.filename as string

    const psychologistIdOrError = Uuid.create(psychologistId)
    const nameOrError = PersonName.create(name)
    const crpOrError = Crp.create(crp)
    const phoneOrError = Phone.create(phone)
    const pricePerSessionOrError = Currency.create(Number(pricePerSession))

    if (psychologistIdOrError.isLeft()) return unprocessableEntity(psychologistIdOrError.value)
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

    const result = await this.updatePsychologistUseCase.execute({
      psychologistId: psychologistIdOrError.value,
      name: nameOrError.value,
      crp: crpOrError.value,
      phone: phoneOrError.value,
      avatarFile: avatarOrNull,
      email: emailOrNull,
      bio: bioOrNull,
      pricePerSession: pricePerSessionOrError.value,
      specialties,
    })

    if (result.isLeft()) return badRequest(result.value)

    return ok(result.value)
  }
}
