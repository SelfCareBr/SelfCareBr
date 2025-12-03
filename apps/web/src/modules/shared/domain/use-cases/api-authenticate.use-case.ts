import { faker } from '@faker-js/faker'
import { HttpClient } from '@frontend/common/protocols'

import { Either, right } from '@shared/contracts'

import type { AccountModel } from '@/modules/auth/domain/models/account.model'

export type AuthenticateUseCaseInput = {
  cpf: string
  password: string
}

export type AuthenticateUseCaseOutputSuccess = AccountModel

export type AuthenticateUseCaseOutputError = Error

export interface AuthenticateUseCaseInterface {
  execute(
    input: AuthenticateUseCaseInput
  ): Promise<Either<AuthenticateUseCaseOutputError, AuthenticateUseCaseOutputSuccess>>
}

export class ApiAuthenticateUseCase implements AuthenticateUseCaseInterface {
  constructor(
    private readonly url: string,
    private readonly httpClient: HttpClient
  ) {}

  execute = async (
    _input: AuthenticateUseCaseInput
  ): Promise<Either<AuthenticateUseCaseOutputError, AuthenticateUseCaseOutputSuccess>> => {
    // const response = await this.httpClient.request<
    //   ApiSuccess<AuthenticateUseCaseOutputSuccess>,
    //   ApiError<AuthenticateUseCaseOutputError>
    // >({
    //   url: this.url,
    //   method: 'post',
    //   body: {
    //     cpf: input.cpf,
    //     password: input.password,
    //   },
    // })

    // return handleApiResponse(response)
    const date = new Date()

    return right({
      type: 'user',
      accessToken: faker.string.uuid(),
      refreshToken: faker.string.uuid(),
      user: {
        id: faker.string.uuid(),
        cpf: '50870470094',
        name: faker.person.fullName(),
        avatar: faker.image.avatar(),
        createdAt: `${date.getDate()}/${date.getMonth()}/${date.getFullYear()}`,
        createdByUser: {
          id: faker.string.uuid(),
          name: faker.company.name(),
        },
      },
    })
  }
}
