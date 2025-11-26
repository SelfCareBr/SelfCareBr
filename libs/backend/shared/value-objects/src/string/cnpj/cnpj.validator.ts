export function isCnpjValid(rawCnpj: string) {
  const cnpj = cleanCnpj(rawCnpj)
  if (isInvalidLength(cnpj)) return false
  if (isIdenticalDigits(cnpj)) return false
  const firstCheckDigit = calculateCheckDigit(cnpj, cnpj.length - 2)
  const secondCheckDigit = calculateCheckDigit(cnpj, cnpj.length - 1)
  const calculatedCheckDigits = `${firstCheckDigit}${secondCheckDigit}`
  const checkDigits = extractCheckDigits(cnpj)
  return checkDigits === calculatedCheckDigits
}

function cleanCnpj(cnpj: string) {
  return cnpj.replace(/\D/g, '')
}

function isInvalidLength(cnpj: string) {
  return cnpj.length !== 14
}

function isIdenticalDigits(cnpj: string) {
  const [firstDigit] = cnpj
  return [...cnpj].every((digit) => digit === firstDigit)
}

function calculateCheckDigit(cnpj: string, position: number) {
  const numbers = cnpj.substring(0, position)
  let sum = 0
  let factor = position - 7
  for (let i = position; i >= 1; i--) {
    sum += parseInt(numbers.charAt(position - i)) * factor--
    if (factor < 2) factor = 9
  }
  const checkDigit = sum % 11 < 2 ? 0 : 11 - (sum % 11)
  return checkDigit
}

function extractCheckDigits(cnpj: string) {
  return cnpj.slice(-2)
}
