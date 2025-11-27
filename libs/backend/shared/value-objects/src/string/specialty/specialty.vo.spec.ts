import { ValueObjectValueInvalidError } from '../../value-object-value-invalid.error'
import { Specialty } from './specialty.vo'

describe('Value Object - Specialty', () => {
  test('create valid', () => {
    const vo = Specialty.create('Terapia Cognitivo-Comportamental')
    expect(vo.isRight()).toBeTruthy()
    expect(vo.value).toBeInstanceOf(Specialty)
    const s = vo.value as Specialty
    expect(s.value).toBe('Terapia Cognitivo-Comportamental')
  })

  test('create invalid', () => {
    const vo = Specialty.create('')
    expect(vo.isLeft()).toBeTruthy()
    expect(vo.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })
})
