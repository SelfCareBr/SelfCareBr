import { phoneFormatter } from './phone.formatter'
import { ANONYMIZED_PHONE } from './phone.vo'

const VALID_DDD = [
  11, 12, 13, 14, 15, 16, 17, 18, 19, 21, 22, 24, 27, 28, 31, 32, 33, 34, 35, 37, 38, 41, 42, 43,
  44, 45, 46, 47, 48, 49, 51, 53, 54, 55, 61, 62, 64, 63, 65, 66, 67, 68, 69, 71, 73, 74, 75, 77,
  79, 81, 82, 83, 84, 85, 86, 87, 88, 89, 91, 92, 93, 94, 95, 96, 97, 98, 99,
]

export function isPhoneValid(phone: string) {
  const digits = phone.replace(/\D/g, '')

  if (digits.length < 12) return false

  const formattedPhone = phoneFormatter(phone)

  return phone === ANONYMIZED_PHONE || isValid(formattedPhone)
}

function isValid(phone: string) {
  if (!/^\d{13}$/.test(phone)) return false
  if (!isDDDValid(phone)) return false
  if (!isBrazilianNumber(phone)) return false
  if (!isMobileNumber(phone)) return false

  return true
}

function isDDDValid(formattedPhone: string) {
  const ddd = parseInt(formattedPhone.substring(2, 4))

  return VALID_DDD.includes(ddd)
}

function isBrazilianNumber(formattedPhone: string) {
  const brazilianNumber = parseInt(formattedPhone.substring(0, 2))

  if (brazilianNumber !== 55) return false

  return true
}

function isMobileNumber(formattedPhone: string) {
  // In Brazil, mobile numbers have the ninth digit
  const ninthDigit = formattedPhone.at(4)
  return ninthDigit === '9'
}
