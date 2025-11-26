import { isSequentialIdValid } from './sequential-id.validator'

describe('SequentialId Validator', () => {
  test('deve aceitar um SequentialId válido', () => {
    const sequentialId = 3
    expect(isSequentialIdValid(sequentialId)).toBeTruthy()
  })

  test('não deve aceitar um SequentialId com casas decimais', () => {
    const sequentialId = 2.3
    expect(isSequentialIdValid(sequentialId)).toBeFalsy()
  })

  test('não deve aceitar um SequentialId negativo', () => {
    const sequentialId = -1
    expect(isSequentialIdValid(sequentialId)).toBeFalsy()
  })
})
