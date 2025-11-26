import { AppError } from '.'

export class CategoryWithActiveEstablishmentsError extends AppError {
  constructor() {
    super({
      name: 'CategoryWithActiveEstablishmentsError',
      message: 'Existem estabelecimentos ativos vinculados a categoria.',
    })
  }
}
