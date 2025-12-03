import { faker } from '@faker-js/faker'

export type UserAccountModel = {
  type: 'user'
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

export type PsychologistAccountModel = {
  type: 'psychologist'
  accessToken: string
  refreshToken: string
  psychologist: {
    id: string
    name: string
    avatar: string | null
    crp: string
    phone: string
    email: string | null
    createdAt: string
  }
}

export type AccountModel = UserAccountModel | PsychologistAccountModel

export const baseAccountModel: AccountModel = {
  type: 'user',
  refreshToken: '',
  accessToken: '',
  user: {
    avatar: '',
    cpf: '',
    createdAt: '',
    email: '',
    id: '',
    name: '',
    phone: '',
  },
}

export const makeAccountModel = (): AccountModel => ({
  type: 'user',
  accessToken: faker.string.uuid(),
  refreshToken: faker.string.uuid(),
  user: {
    id: faker.string.uuid(),
    name: faker.person.fullName(),
    avatar: faker.image.avatar(),
    cpf: faker.string.numeric(11),
    phone: faker.phone.number(),
    email: faker.internet.email(),
    createdAt: faker.date.past().toISOString(),
  },
})
