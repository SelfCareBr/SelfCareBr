import { DELETED_CPF_INPUT } from './cpf.vo'

const FIRST_DIGIT_FACTOR = 10
const SECOND_DIGIT_FACTOR = 11

export function isCpfValid(rawCpf: string) {
  const cleanCpf = clearCpf(rawCpf)

  return isValid(cleanCpf) || isDeletedUser(cleanCpf)
}

function isValid(cpf: string) {
  if (isInvalidLength(cpf)) return false
  if (isIdenticalDigits(cpf)) return false
  const calculatedCheckDigit1 = calculateCheckDigit(cpf, FIRST_DIGIT_FACTOR)
  const calculatedCheckDigit2 = calculateCheckDigit(cpf, SECOND_DIGIT_FACTOR)
  const checkDigit = extractCheckDigit(cpf)
  const calculatedCheckDigit = `${calculatedCheckDigit1}${calculatedCheckDigit2}`
  return checkDigit === calculatedCheckDigit
}

function clearCpf(cpf: string) {
  return cpf.replace(/\D/g, '')
}

function isInvalidLength(cpf: string) {
  return cpf.length !== 11
}

function isIdenticalDigits(cpf: string) {
  const [firstDigit] = cpf
  return [...cpf].every((digit) => digit === firstDigit) && cpf !== DELETED_CPF_INPUT
}

function calculateCheckDigit(cpf: string, factor: number) {
  const total = [...cpf].reduce((total, digit) => {
    if (factor > 1) total += parseInt(digit) * factor--
    return total
  }, 0)
  const rest = total % 11
  return rest < 2 ? 0 : 11 - rest
}

function extractCheckDigit(cpf: string) {
  return cpf.slice(-2)
}

function isDeletedUser(cpf: string) {
  return cpf === DELETED_CPF_INPUT
}
