import { Either } from '@shared/contracts'

export type UpdateAvailabilitiesInput = {
  psychologistId: string
  availabilities: {
    weekDay: string
    timeSlots: string[]
  }[]
}

export type UpdateAvailabilitiesSuccess = {
  psychologistId: string
}

export type UpdateAvailabilitiesError = {
  message: string
}

export interface UpdateAvailabilitiesUseCaseInterface {
  execute(
    input: UpdateAvailabilitiesInput
  ): Promise<Either<UpdateAvailabilitiesError, UpdateAvailabilitiesSuccess>>
}
