import { isSpecialtyValid } from './specialty.validator'

describe('Value Object - Specialty validator', () => {
  test('valid specialties', () => {
    expect(isSpecialtyValid('Terapia Cognitivo-Comportamental')).toBe(true)
    expect(isSpecialtyValid('Psicanálise')).toBe(true)
    expect(isSpecialtyValid('Infanto-Juvenil')).toBe(true)
    expect(isSpecialtyValid('Casal/Família')).toBe(true)
  })

  test('invalid specialties', () => {
    expect(isSpecialtyValid('')).toBe(false)
    expect(isSpecialtyValid('A')).toBe(false)
    expect(isSpecialtyValid('x'.repeat(41))).toBe(false)
    expect(isSpecialtyValid('Inv@lida')).toBe(false)
  })
})
