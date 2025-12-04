import { Either } from '@shared/contracts'

import { ShowPsychologistModel } from '../../models/show-psychologist.model'

export type ShowPsychologistUseCaseSuccess = ShowPsychologistModel

export type ShowPsychologistUseCaseError = Error

export interface ShowPsychologistUseCaseInterface {
  execute(id: string): Promise<Either<ShowPsychologistUseCaseError, ShowPsychologistUseCaseSuccess>>
}
