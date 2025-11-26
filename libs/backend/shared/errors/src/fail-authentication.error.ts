import { AppError } from './app-error'

export enum FailAuthenticationFieldTypes {
  GOOGLE = 'Google',
  APPLE = 'Apple',
}

export class FailAuthenticationError extends AppError {
  constructor(social: FailAuthenticationFieldTypes) {
    super({
      name: 'FailAuthenticationError',
      message: `Autenticação com ${social} falhou`,
    })
  }
}
