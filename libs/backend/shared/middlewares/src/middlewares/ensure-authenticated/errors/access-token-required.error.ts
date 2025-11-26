import { AppError } from '@backend/shared/errors'

export class AccessTokenRequiredError extends AppError {
  constructor() {
    super({
      name: 'AccessTokenRequiredError',
      message: 'Você precisa fornecer um Access Token',
    })
  }
}
