import { isJwtValid } from './jwt.validator'

const VALID_JWT =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE2NTI2NjI2MjIsImV4cCI6MTY1MjY2MzUyMiwic3ViIjoiZDFmNTk0MjUtMzA5Zi00YmJlLWFiNTItMGVhYWM2YzE3YWI1In0.fv5JLREzTZd5W8ufBDg3bojkhK6bPcY675KHKgU__yA'

const INVALID_JWT = [
  'a24a6ea4-ce75-4665-a070',
  'ey.J.hbGciOiJIUzI.1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE2NTI2NjI2MjIsImV4cCI6MTY1MjY2MzUyMiwic3ViIjoiZDFmNTk0MjUtMzA5Zi00YmJlLWFiNTItMGVhYWM2YzE3YWI1In0.fv5JLREzTZd5W8ufBDg3bojkhK6bPcY675KHKgU__yA.fv5JLREzTZd5W8ufBDg3bojkhK6bPcY675KHKgU__yA.fv5JLREzTZd5W8ufBDg3bojkhK6bPcY675KHKgU__yA',
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9',
  'undefined',
]

describe('JWT Validator', () => {
  test('Deve aceitar um jwt válido', () => {
    expect(isJwtValid(VALID_JWT)).toBe(true)
  })

  test.each(INVALID_JWT)('Não deve aceitar um jwt inválido', function (jwt) {
    expect(isJwtValid(jwt)).toBe(false)
  })
})
