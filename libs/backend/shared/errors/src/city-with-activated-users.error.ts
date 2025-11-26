import { AppError } from '.'

export class CityWithActivatedUsersError extends AppError {
  constructor() {
    super({
      name: 'CityWithActivatedUsersError',
      message: 'Existem Usuários ativos vinculado a cidade.',
    })
  }
}
