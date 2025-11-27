import { HttpRequest } from '@backend/shared/application'
import { NotFoundError } from '@backend/shared/errors'
import {
  FakeImageManipulationProvider,
  FakeStorageProvider,
  ImageManipulationProviderInterface,
  StorageProviderInterface,
} from '@backend/shared/providers'
import { ValueObjectValueInvalidError } from '@backend/shared/value-objects'

import { UpdatePsychologistProfileAvatarController } from '.'
import {
  PsychologistsRepositoryInterface,
  UpdatePsychologistProfileAvatarUseCase,
  createFakePsychologist,
} from '../../../domain'
import { InMemoryPsychologistsRepository } from '../../../infra/database/in-memory'

describe('Controller - UpdatePsychologistProfileAvatar', () => {
  let storageProvider: StorageProviderInterface
  let imageManipulationProvider: ImageManipulationProviderInterface
  let psychologistsRepository: PsychologistsRepositoryInterface
  let updatePsychologistProfileAvatarController: UpdatePsychologistProfileAvatarController

  beforeEach(() => {
    storageProvider = new FakeStorageProvider()
    imageManipulationProvider = new FakeImageManipulationProvider()
    psychologistsRepository = new InMemoryPsychologistsRepository()

    const updatePsychologistProfileAvatarUseCase = new UpdatePsychologistProfileAvatarUseCase(
      psychologistsRepository,
      storageProvider,
      imageManipulationProvider
    )

    updatePsychologistProfileAvatarController = new UpdatePsychologistProfileAvatarController(
      updatePsychologistProfileAvatarUseCase
    )
  })

  test('Deve obter sucesso ao receber dados validos', async () => {
    const psychologist = createFakePsychologist()

    await psychologistsRepository.save(psychologist)

    const request: HttpRequest = {
      user: {
        id: psychologist.id,
      },
      query: {
        rotation: 10,
      },
      file: {
        filename: 'sample-image.jpeg',
      },
    }

    const response = await updatePsychologistProfileAvatarController.handle(request)

    expect(response.statusCode).toBe(200)
  })

  test('Deve obter erro ao receber regra de negócio inválida', async () => {
    const psychologist = createFakePsychologist()

    const request: HttpRequest = {
      user: {
        id: psychologist.id,
      },
      query: {
        rotation: 10,
      },
      file: {
        filename: 'sample-image.jpeg',
      },
    }

    const response = await updatePsychologistProfileAvatarController.handle(request)

    expect(response.statusCode).toBe(400)
    expect(response.data).toBeInstanceOf(NotFoundError)
  })

  test('Deve obter erro ao receber um filename inválido', async () => {
    const psychologist = createFakePsychologist()

    const request: HttpRequest = {
      user: {
        id: psychologist.id,
      },
      query: {
        rotation: 10,
      },
      file: {
        filename: 'invalid/name',
      },
    }

    const response = await updatePsychologistProfileAvatarController.handle(request)

    expect(response.statusCode).toBe(422)
    expect(response.data).toBeInstanceOf(ValueObjectValueInvalidError)
  })
})
