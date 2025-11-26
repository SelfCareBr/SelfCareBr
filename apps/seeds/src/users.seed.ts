/* eslint-disable no-console */

import { PrismaUsersRepository, createFakeUser, User } from '@backend/modules'
import {
  PrismaClientManager,
  PrismaTransactionScope,
  makeContextProvider,
  prisma,
} from '@backend/shared/database'
import { makeHashProvider } from '@backend/shared/providers'
import { fakerPT_BR as faker } from '@faker-js/faker'

const contextProvider = makeContextProvider()
const clientManager = new PrismaClientManager(prisma, contextProvider)
const transactionScope = new PrismaTransactionScope(prisma, contextProvider)
const usersRepository = new PrismaUsersRepository(clientManager, transactionScope)
const hashProvider = makeHashProvider()

export async function usersSeed(): Promise<User[]> {
  console.log('🟡 Criando Usuários...')
  try {
    const creator = createFakeUser({
      name: 'Thiago Simões',
      cpf: '019.717.526-06',
      email: faker.internet.email({ firstName: 'Thiago', lastName: 'Simoes' }),
      password: await hashProvider.generateHash('validpassword1'),
    })
    await usersRepository.save(creator)

    const users: User[] = []
    users.push(
      createFakeUser({
        name: 'Karoline Rodrigues',
        email: faker.internet.email({ firstName: 'Karoline', lastName: 'Rodrigues' }),
        password: await hashProvider.generateHash('SelfCare2023'),
        createdByUserId: creator.id.value,
      }),
      createFakeUser({
        name: 'Henrique Chagas',
        email: faker.internet.email({ firstName: 'Henrique', lastName: 'Chagas' }),
        password: await hashProvider.generateHash('validpassword1'),
        createdByUserId: creator.id.value,
      }),
      createFakeUser({
        name: 'Vinicius Pimenta',
        email: faker.internet.email({ firstName: 'Vinicius', lastName: 'Pimenta' }),
        password: await hashProvider.generateHash('validpassword1'),
        createdByUserId: creator.id.value,
      }),
      createFakeUser({
        name: 'Renato Figueiredo Pereira',
        email: faker.internet.email({ firstName: 'Renato', lastName: 'Pereira' }),
        password: await hashProvider.generateHash('validpassword1'),
        createdByUserId: creator.id.value,
      }),
      createFakeUser({
        name: 'Andrew Takeshi Tanaka de Vita',
        email: faker.internet.email({ firstName: 'Andrew', lastName: 'Takeshi' }),
        password: await hashProvider.generateHash('validpassword1'),
        createdByUserId: creator.id.value,
      }),
      createFakeUser({
        name: 'Marcelo Soares de Oliveira Junior',
        email: faker.internet.email({ firstName: 'Marcelo', lastName: 'Soares' }),
        password: await hashProvider.generateHash('validpassword1'),
        createdByUserId: creator.id.value,
      }),
      createFakeUser({
        name: 'Gabriel Teixeira Mesquita',
        email: faker.internet.email({ firstName: 'Gabriel', lastName: 'Mesquita' }),
        password: await hashProvider.generateHash('validpassword1'),
        createdByUserId: creator.id.value,
      })
    )

    for (const e of users) {
      await usersRepository.save(e)
    }

    console.log('🟢 Sucesso ao criar Usuários!')
    return users
  } catch (error) {
    console.log('🔴 Erro ao criar Usuários!')
    throw error
  }
}
