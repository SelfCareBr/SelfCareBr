/* eslint-disable no-console */

import {
  PrismaUsersRepository,
  PrismaWalletsRepository,
  createFakeUser,
  createFakeWallet,
  User,
} from '@backend/modules'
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
const walletsRepository = new PrismaWalletsRepository(clientManager, transactionScope)
const hashProvider = makeHashProvider()

export async function usersSeed(): Promise<User[]> {
  console.log('🟡 Criando Usuários...')
  try {
    const hashedPassword = await hashProvider.generateHash('validpassword1')

    const creator = createFakeUser({
      name: 'Thiago Simões',
      cpf: '019.717.526-06',
      email: faker.internet.email({ firstName: 'Thiago', lastName: 'Simoes' }),
      password: hashedPassword,
    })
    await walletsRepository.save(createFakeWallet({ id: creator.walletId, balance: 50000 }))
    await usersRepository.save(creator)

    const users: User[] = [creator]
    users.push(
      createFakeUser({
        name: 'Paciente Demo',
        email: 'paciente.demo@selfcare.test',
        password: hashedPassword,
        cpf: '123.456.789-09',
        phone: '5521999990001',
        createdByUserId: creator.id.value,
      }),
      createFakeUser({
        name: 'Karoline Rodrigues',
        email: faker.internet.email({ firstName: 'Karoline', lastName: 'Rodrigues' }),
        password: hashedPassword,
        createdByUserId: creator.id.value,
      }),
      createFakeUser({
        name: 'Henrique Chagas',
        email: faker.internet.email({ firstName: 'Henrique', lastName: 'Chagas' }),
        password: hashedPassword,
        createdByUserId: creator.id.value,
      }),
      createFakeUser({
        name: 'Vinicius Pimenta',
        email: faker.internet.email({ firstName: 'Vinicius', lastName: 'Pimenta' }),
        password: hashedPassword,
        createdByUserId: creator.id.value,
      }),
      createFakeUser({
        name: 'Renato Figueiredo Pereira',
        email: faker.internet.email({ firstName: 'Renato', lastName: 'Pereira' }),
        password: hashedPassword,
        createdByUserId: creator.id.value,
      }),
      createFakeUser({
        name: 'Andrew Takeshi Tanaka de Vita',
        email: faker.internet.email({ firstName: 'Andrew', lastName: 'Takeshi' }),
        password: hashedPassword,
        createdByUserId: creator.id.value,
      }),
      createFakeUser({
        name: 'Marcelo Soares de Oliveira Junior',
        email: faker.internet.email({ firstName: 'Marcelo', lastName: 'Soares' }),
        password: hashedPassword,
        createdByUserId: creator.id.value,
      }),
      createFakeUser({
        name: 'Gabriel Teixeira Mesquita',
        email: faker.internet.email({ firstName: 'Gabriel', lastName: 'Mesquita' }),
        password: hashedPassword,
        createdByUserId: creator.id.value,
      }),
      createFakeUser({
        name: 'Lívia Martins',
        email: faker.internet.email({ firstName: 'Livia', lastName: 'Martins' }),
        password: hashedPassword,
        createdByUserId: creator.id.value,
      }),
      createFakeUser({
        name: 'Otávio Neves',
        email: faker.internet.email({ firstName: 'Otavio', lastName: 'Neves' }),
        password: hashedPassword,
        createdByUserId: creator.id.value,
      })
    )

    for (const e of users) {
      await walletsRepository.save(createFakeWallet({ id: e.walletId, balance: 50000 }))
      await usersRepository.save(e)
    }

    console.log('🟢 Sucesso ao criar Usuários!')
    return users
  } catch (error) {
    console.log('🔴 Erro ao criar Usuários!')
    throw error
  }
}
