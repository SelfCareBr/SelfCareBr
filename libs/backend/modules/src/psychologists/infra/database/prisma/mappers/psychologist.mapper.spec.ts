import { WeekDayTypes } from '@backend/shared/value-objects'

import {
  createFakePsychologist,
  createFakePsychologistAvailability,
} from '../../../../domain/entities'
import { PsychologistAvailabilityMapper } from './psychologist-availability.mapper'
import { PsychologistMapper } from './psychologist.mapper'

describe('Mapper - Psychologist', () => {
  test('toModel', () => {
    const entity = createFakePsychologist({
      avatar: 'avatar.jpg',
      bio: 'Biografia válida',
      specialties: ['TCC', 'Ansiedade'],
      pricePerSession: 2000,
      walletId: 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
      availabilities: [
        createFakePsychologistAvailability({
          weekDay: WeekDayTypes.MONDAY,
          timeSlots: ['09:00'],
        }),
      ],
    })

    const availabilities = entity.props.availabilities.map((availability) =>
      PsychologistAvailabilityMapper.toModel({
        psychologistAvailabilityEntity: availability,
        psychologistId: entity.id,
      })
    )

    const result = PsychologistMapper.toModel(entity)

    expect(result).toEqual({
      id: entity.id.value,
      name: entity.name,
      email: entity.email,
      phone: entity.phone,
      password: entity.password,
      crp: entity.crp,
      avatar: entity.avatar,
      bio: entity.bio,
      specialties: entity.specialties,
      pricePerSession: entity.pricePerSession,
      refreshToken: entity.refreshToken,
      walletId: entity.walletId,
      createdAt: entity.createdAt.value,
      updatedAt: entity.updatedAt.value,
      deletedAt: entity.deletedAt?.value ?? null,
      availabilities,
    })
  })

  test('toDomain', () => {
    const entity = createFakePsychologist({
      avatar: 'avatar.jpg',
      bio: 'Biografia válida',
      specialties: ['TCC', 'Ansiedade'],
      pricePerSession: 2200,
      walletId: 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb',
      availabilities: [
        createFakePsychologistAvailability({
          weekDay: WeekDayTypes.MONDAY,
          timeSlots: ['09:00'],
        }),
      ],
    })

    const baseModel = PsychologistMapper.toModel(entity)

    const result = PsychologistMapper.toDomain(baseModel)

    expect(result).toEqual(entity)
  })
})
