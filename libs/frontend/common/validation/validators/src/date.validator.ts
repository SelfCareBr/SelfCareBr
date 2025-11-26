import { parseDate } from '@frontend/common/utils'
import { FieldValidator, ValidationData } from '@frontend/common/validation/protocols'
import { isAfter } from 'date-fns/isAfter'
import { isBefore } from 'date-fns/isBefore'
import { isEqual } from 'date-fns/isEqual'
import { startOfDay } from 'date-fns/startOfDay'

export type DateValidatorOptions = {
  min?: { value: Date; message: string }
  max?: { value: Date; message: string }
}

export class DateValidator implements FieldValidator {
  constructor(
    readonly field: string,
    readonly options?: DateValidatorOptions
  ) {}

  validate(field: ValidationData): Error | null {
    if (!field[this.field]) return null

    const fieldValue = field[this.field] as string
    const isValid = isDateValid(fieldValue)

    if (!isValid) return new Error('Data Inválida')

    const fieldDate = parseDate(fieldValue, 'dd/MM/yyyy')

    if (this.options?.min) {
      const startOfMin = startOfDay(this.options.min.value)
      if (isEqual(fieldDate, startOfMin)) return null
      if (isAfter(fieldDate, startOfMin)) return null
      return new Error(this.options.min.message)
    }

    if (this.options?.max) {
      const startOfMax = startOfDay(this.options.max.value)
      if (isEqual(fieldDate, startOfMax)) return null
      if (isBefore(fieldDate, startOfMax)) return null
      return new Error(this.options.max.message)
    }

    return null
  }
}

const MINIMUM_YEAR = 1900
const FEBRUARY = 2
const APRIL = 4
const JUNE = 6
const SEPTEMBER = 9
const NOVEMBER = 11
const MAX_VALUE_MONTH = 12

export function isDateValid(date: string) {
  const regularExpression = /^[0-3]?\d\/[0-3]?\d\/\d{4}$/
  if (!regularExpression.test(date)) return false

  const dateSplitted = date.split('/')
  const day = parseInt(dateSplitted[0])
  const month = parseInt(dateSplitted[1])
  const year = parseInt(dateSplitted[2])
  if (isEqualToZero(day, month)) return false
  if (isYearBefore1900(year)) return false
  if (isMonthGreaterThanTwelve(month)) return false
  if (!isDayValid(day, month, year)) return false
  if (isYearGreaterThanCurrent(year)) return false

  return true
}

function isEqualToZero(day: number, month: number) {
  return day === 0 || month === 0
}

function isYearBefore1900(year: number) {
  return year < MINIMUM_YEAR
}

function isMonthGreaterThanTwelve(month: number) {
  return month > MAX_VALUE_MONTH
}

function isDayValid(day: number, month: number, year: number) {
  if (isFebruary(month) && isLeapYear(year)) return day <= 29
  if (isFebruary(month)) return day <= 28
  if (isAprilOrJuneOrSeptemberOrNovember(month)) return day <= 30
  return day <= 31
}

function isFebruary(month: number) {
  return month === FEBRUARY
}

function isLeapYear(year: number) {
  return year % 4 === 0
}

function isAprilOrJuneOrSeptemberOrNovember(month: number) {
  return month === APRIL || month === JUNE || month === SEPTEMBER || month === NOVEMBER
}

function isYearGreaterThanCurrent(year: number) {
  const currentYear = new Date().getFullYear()
  return year > currentYear
}
