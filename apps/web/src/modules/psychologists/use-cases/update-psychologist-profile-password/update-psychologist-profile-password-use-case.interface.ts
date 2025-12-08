import { UnexpectedError } from '@frontend/common/utils'

import { Either } from '@shared/contracts'

export type UpdatePsychologistProfilePasswordUseCaseInput = {
  password: string
}

export type UpdatePsychologistProfilePasswordUseCaseOutputSuccess = undefined
export type UpdatePsychologistProfilePasswordUseCaseOutputError = UnexpectedError

export interface UpdatePsychologistProfilePasswordUseCaseInterface {
  execute(
    input: UpdatePsychologistProfilePasswordUseCaseInput
  ): Promise<
    Either<
      UpdatePsychologistProfilePasswordUseCaseOutputError,
      UpdatePsychologistProfilePasswordUseCaseOutputSuccess
    >
  >
}
