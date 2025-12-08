import { ScheduledAt } from './scheduled-at.vo'

describe('Value Object - ScheduledAt', () => {
  it('deve criar com data válida', () => {
    const date = new Date('2025-01-01T09:00:00Z')
    const scheduledAtOrError = ScheduledAt.create(date)

    expect(scheduledAtOrError.isRight()).toBeTruthy()
    expect((scheduledAtOrError.value as ScheduledAt).value).toEqual(date)
  })

  it('deve rejeitar data inválida', () => {
    const scheduledAtOrError = ScheduledAt.create(new Date('invalid'))

    expect(scheduledAtOrError.isLeft()).toBeTruthy()
  })
})
