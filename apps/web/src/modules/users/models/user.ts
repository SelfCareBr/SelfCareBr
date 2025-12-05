import { faker } from '@faker-js/faker'

// removed dependency on establishments domain

export type UserModel = {
  id: string
  name: string
  cpf: string
  phone: string
  password?: string
  email: string | null
  avatarFile?: string | null
  avatarRotation?: number | null

  avatar?: string | null

  createdAt?: string
  createdByUser?: {
    id: string
    name: string
  }
  consultations?: Array<{
    id: string
    scheduledAt: string
    status: string
    psychologist: {
      id: string
      name: string
      avatar: string | null
    }
  }>
}

export const makeFakeUserModel = (props?: Partial<UserModel>): UserModel => {
  return {
    id: faker.string.uuid(),
    name: faker.lorem.word(),
    cpf: faker.lorem.word(),
    phone: faker.number.int().toString(),
    email: faker.internet.email(),

    avatar: faker.image.avatar(),
    createdAt: new Date().toISOString(),
    ...props,
  }
}
