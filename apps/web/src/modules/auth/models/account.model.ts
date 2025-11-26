import { faker } from '@faker-js/faker'

export type AccountModel = {
  accessToken: string
  refreshToken: string
  user: {
    id: string
    name: string
    avatar: string | null
    cpf: string
    phone: string
    email: string | null
    createdAt: string
  }
}

export const makeAccountModel = (): AccountModel => ({
  accessToken: faker.string.uuid(),
  refreshToken: faker.string.uuid(),
  user: {
    id: faker.string.uuid(),
    name: faker.string.uuid(),
    avatar: faker.string.uuid(),
    cpf: faker.string.uuid(),
    phone: faker.string.uuid(),
    email: faker.string.uuid(),
    createdAt: faker.string.uuid(),
  },
})
