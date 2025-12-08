import { ValueObjectValueInvalidError } from '../../value-object-value-invalid.error'
import { Time } from './time.vo'

describe('Value Object - Time', () => {
  it('deve aceitar horário válido', () => {
    const timeOrError = Time.create('10:00')

    expect(timeOrError.isRight()).toBeTruthy()
    expect((timeOrError.value as Time).value).toEqual('10:00')
  })

  it('deve formatar removendo espaços', () => {
    const timeOrError = Time.create('  07:15 ')
    expect((timeOrError.value as Time).value).toEqual('07:15')
  })

  it('deve rejeitar horário inválido', () => {
    const timeOrError = Time.create('invalid')

    expect(timeOrError.isLeft()).toBeTruthy()
    expect(timeOrError.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })
})
