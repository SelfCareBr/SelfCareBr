import { Either } from '@shared/contracts'

import { PsychologistModel } from '../../models/psychologist.model'

export type ListPsychologistsUseCaseSuccess = PsychologistModel[]

export type ListPsychologistsUseCaseError = Error

export interface ListPsychologistsUseCaseInterface {
  execute(): Promise<Either<ListPsychologistsUseCaseError, ListPsychologistsUseCaseSuccess>>
}
