import { AppError } from '.'

export class GeoDBCitiesProviderError extends AppError {
  constructor(body: any) {
    super({
      name: 'GeoDBCitiesProviderError',
      message: `Erro na operação do provedor de busca por cidades`,
      body,
    })
  }
}
