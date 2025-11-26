import { DateValidator } from './date.validator'

const yesterday = new Date()
yesterday.setUTCDate(yesterday.getUTCDate() - 1)
const validDate = [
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
  '13/03/1997',
  `${yesterday.getUTCDate()}/${yesterday.getUTCMonth() + 1}/${yesterday.getUTCFullYear() - 1}`,
]
const invalidDate = [
  'invalid',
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

describe(DateValidator.name, () => {
  test.each(invalidDate)('Deve validar uma data inválida', function (date) {
    const validator = new DateValidator('date')
    const result = validator.validate({ date: date })
    expect(result).toStrictEqual(new Error('Data Inválida'))
  })

  test.each(validDate)('Deve validar uma data válida', function (date) {
    const validator = new DateValidator('date')
    const result = validator.validate({ date: date })
    expect(result).toBeNull()
  })
})
