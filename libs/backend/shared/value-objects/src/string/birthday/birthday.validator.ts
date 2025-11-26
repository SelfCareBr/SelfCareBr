const MINIMUM_YEAR = 1900
const FEBRUARY = 2
const APRIL = 4
const JUNE = 6
const SEPTEMBER = 9
const NOVEMBER = 11
const MAX_VALUE_MONTH = 12

export function isBirthdayValid(birthday: string) {
  const regularExpression = /^[0-3]?\d\/[0-3]?\d\/\d{4}$/
  if (!regularExpression.test(birthday)) return false

  const birthdaySplitted = birthday.split('/')
  const day = parseInt(birthdaySplitted[0])
  const month = parseInt(birthdaySplitted[1])
  const year = parseInt(birthdaySplitted[2])
  if (isEqualToZero(day, month)) return false
  if (isYearBefore1900(year)) return false
  if (isMonthGreaterThanTwelve(month)) return false
  if (!isDayValid(day, month, year)) return false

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
