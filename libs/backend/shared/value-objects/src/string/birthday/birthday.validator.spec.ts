import { isBirthdayValid } from './birthday.validator'
const yesterday = new Date()
yesterday.setUTCDate(yesterday.getUTCDate() - 1)
const validBirthday = [
  '01/01/1995',
  '1/01/1995',
  '01/1/1995',
  '1/1/1995',
  '28/02/1995',
  '29/02/1996',
  '02/02/1995',
  '30/04/1995',
  '30/06/1995',
  '30/09/1995',
  '30/11/1995',
  `${yesterday.getUTCDate()}/${yesterday.getUTCMonth() + 1}/${yesterday.getUTCFullYear()}`,
]
const tomorrow = new Date()
tomorrow.setUTCDate(tomorrow.getUTCDate() + 1)
const invalidBirthday = [
  '00/01/2000',
  '01/00/2000',
  '01/01/1899',
  '01/13/2000',
  '30/02/2000',
  '29/02/1999',
  '31/04/2000',
  '31/06/2000',
  '31/09/2000',
  '31/11/2000',
  '32/12/2000',
]

describe('Birthday Validator', () => {
  test.each(validBirthday)('Deve validar uma data válida', function (birthday) {
    expect(isBirthdayValid(birthday)).toBeTruthy()
  })

  test.each(invalidBirthday)('Deve validar uma data inválida', function (birthday) {
    expect(isBirthdayValid(birthday)).toBeFalsy()
  })
})
