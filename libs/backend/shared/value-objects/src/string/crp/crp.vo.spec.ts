import { ValueObjectValueInvalidError } from '../../value-object-value-invalid.error'
import { crpToString } from './crp.to-string'
import { Crp } from './crp.vo'

describe('Value Object - CRP', () => {
  test('create valid', () => {
    const vo = Crp.create('06/12345')
    expect(vo.isRight()).toBeTruthy()
    expect(vo.value).toBeInstanceOf(Crp)
    const crp = vo.value as Crp
    expect(crp.value).toBe('0612345')
  })

  test('create valid with prefix', () => {
    const vo = Crp.create('CRP 06/123456')
    expect(vo.isRight()).toBeTruthy()
    expect(vo.value).toBeInstanceOf(Crp)
    const crp = vo.value as Crp
    expect(crp.value).toBe('06123456')
  })

  test('create invalid', () => {
    const vo = Crp.create('invalid')
    expect(vo.isLeft()).toBeTruthy()
    expect(vo.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('toString formats correctly', () => {
    const vo = Crp.create('CRP 06/123456')
    expect(vo.isRight()).toBeTruthy()
    const crp = vo.value as Crp
    expect(crp.toString()).toBe(crpToString('06123456'))
  })

  test('accept without UF and format with prefix only', () => {
    const vo = Crp.create('06/12345')
    expect(vo.isRight()).toBeTruthy()
    const crp = vo.value as Crp
    expect(crp.toString()).toBe('CRP 06/12345')
  })

  test('accept with UF and ignore state letters', () => {
    const vo = Crp.create('06/12345-sp')
    expect(vo.isRight()).toBeTruthy()
    const crp = vo.value as Crp
    expect(crp.toString()).toBe('CRP 06/12345')
  })
})
