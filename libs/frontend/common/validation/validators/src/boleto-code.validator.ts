import { FieldValidator, ValidationData } from '@frontend/common/validation/protocols'

export class BoletoCodeValidator implements FieldValidator {
  constructor(readonly field: string) {}

  validate(input: ValidationData): Error | null {
    return !input[this.field] || isTicketCodeValid(input[this.field] as string)
      ? null
      : new Error('Código de Boleto Inválido')
  }
}

export function isTicketCodeValid(boletoCode: string): boolean {
  return isTicketCodeValidFormat(boletoCode)
}

function isTicketCodeValidFormat(code: string): boolean {
  const cleanCode = code.replace(/\D/g, '')
  const length = cleanCode.length

  if (![44, 46, 47, 48].includes(length)) {
    return false
  }

  if (length !== 44 && !cleanCode.startsWith('8') && length !== 47) {
    return false
  }

  if (cleanCode.startsWith('8') && (length === 46 || length === 47)) {
    return true
  }

  const codeType = getCodeType(cleanCode)
  return validateCodeWithCheckDigit(cleanCode, codeType)
}

function getCodeType(
  cleanCode: string
): 'CODIGO_DE_BARRAS' | 'LINHA_DIGITAVEL' | 'TAMANHO_INCORRETO' {
  const length = cleanCode.length
  if (length === 44) return 'CODIGO_DE_BARRAS'
  if ([46, 47, 48].includes(length)) return 'LINHA_DIGITAVEL'
  return 'TAMANHO_INCORRETO'
}

function validateCodeWithCheckDigit(cleanCode: string, codeType: string): boolean {
  let boletoType: string
  let computedResult: string

  if (codeType === 'LINHA_DIGITAVEL') {
    boletoType = getBoletoType(cleanCode)

    if (boletoType === 'BANCO' || boletoType === 'CARTAO_DE_CREDITO') {
      const block1 = cleanCode.slice(0, 9) + calculateMod10(cleanCode.slice(0, 9))
      const block2 = cleanCode.slice(10, 20) + calculateMod10(cleanCode.slice(10, 20))
      const block3 = cleanCode.slice(21, 31) + calculateMod10(cleanCode.slice(21, 31))
      const block4 = cleanCode.slice(32, 33)
      const block5 = cleanCode.slice(33)
      computedResult = block1 + block2 + block3 + block4 + block5
    } else {
      const reference = getReference(cleanCode)
      let block1 = ''
      let block2 = ''
      let block3 = ''
      let block4 = ''

      if (reference.mod === 10) {
        block1 = cleanCode.slice(0, 11) + calculateMod10(cleanCode.slice(0, 11))
        block2 = cleanCode.slice(12, 23) + calculateMod10(cleanCode.slice(12, 23))
        block3 = cleanCode.slice(24, 35) + calculateMod10(cleanCode.slice(24, 35))
        block4 = cleanCode.slice(36, 47) + calculateMod10(cleanCode.slice(36, 47))
      } else if (reference.mod === 11) {
        block1 = cleanCode.slice(0, 11)
        block2 = cleanCode.slice(12, 23)
        block3 = cleanCode.slice(24, 35)
        block4 = cleanCode.slice(36, 47)

        const dv1 = parseInt(cleanCode.slice(11, 12), 10)
        const dv2 = parseInt(cleanCode.slice(23, 24), 10)
        const dv3 = parseInt(cleanCode.slice(35, 36), 10)
        const dv4 = parseInt(cleanCode.slice(47, 48), 10)

        return (
          calculateMod11(block1) === dv1 &&
          calculateMod11(block2) === dv2 &&
          calculateMod11(block3) === dv3 &&
          calculateMod11(block4) === dv4
        )
      }
      computedResult = block1 + block2 + block3 + block4
    }
  } else if (codeType === 'CODIGO_DE_BARRAS') {
    boletoType = getBoletoType(cleanCode)

    if (boletoType === 'BANCO' || boletoType === 'CARTAO_DE_CREDITO') {
      const checkDigit = calculateDVBarcode(cleanCode, 4, 11)
      computedResult = cleanCode.slice(0, 4) + checkDigit + cleanCode.slice(5)
    } else {
      const reference = getReference(cleanCode)
      const checkDigit = calculateDVBarcode(cleanCode, 3, reference.mod)
      computedResult = cleanCode.slice(0, 3) + checkDigit + cleanCode.slice(4)
    }
  } else {
    return false
  }
  return cleanCode === computedResult
}

function getBoletoType(cleanCode: string): string {
  if (cleanCode.slice(-14) === '00000000000000' || cleanCode.slice(5, 19) === '00000000000000') {
    return 'CARTAO_DE_CREDITO'
  }
  if (cleanCode.startsWith('8')) {
    const secondDigit = cleanCode.charAt(1)
    switch (secondDigit) {
      case '1':
        return 'ARRECADACAO_PREFEITURA'
      case '2':
        return 'CONVENIO_SANEAMENTO'
      case '3':
        return 'CONVENIO_ENERGIA_ELETRICA_E_GAS'
      case '4':
        return 'CONVENIO_TELECOMUNICACOES'
      case '5':
        return 'ARRECADACAO_ORGAOS_GOVERNAMENTAIS'
      case '7':
        return 'ARRECADACAO_TAXAS_DE_TRANSITO'
      case '6':
      case '9':
        return 'OUTROS'
      default:
        return 'OUTROS'
    }
  }
  return 'BANCO'
}

function getReference(cleanCode: string) {
  const referenceDigit = cleanCode.charAt(2)
  switch (referenceDigit) {
    case '6':
      return { mod: 10, effective: true }
    case '7':
      return { mod: 10, effective: false }
    case '8':
      return { mod: 11, effective: true }
    default:
      return { mod: 11, effective: false }
  }
}

function calculateDVBarcode(cleanCode: string, codePosition: number, mod: number): number | null {
  const codeArray = cleanCode.split('')
  codeArray.splice(codePosition, 1)
  const unifiedCode = codeArray.join('')

  if (mod === 10) {
    return calculateMod10(unifiedCode)
  } else if (mod === 11) {
    return calculateMod11(unifiedCode)
  }
  return null
}

function calculateMod10(num: string): number {
  const digits = num.replace(/\D/g, '')
  let multiplier = 2
  let sum = 0
  let tempStr = ''

  for (let i = digits.length - 1; i >= 0; i--) {
    const product = multiplier * parseInt(digits.charAt(i), 10)
    tempStr = product.toString() + tempStr
    multiplier = multiplier === 2 ? 1 : 2
  }

  for (let i = 0; i < tempStr.length; i++) {
    sum += parseInt(tempStr.charAt(i), 10)
  }
  const remainder = sum % 10
  return remainder !== 0 ? 10 - remainder : 0
}

function calculateMod11(num: string): number {
  const sequence = [4, 3, 2, 9, 8, 7, 6, 5]
  let digitSum = 0
  for (let i = 0, j = 0; i < num.length; i++) {
    const multiplier = sequence[j]
    digitSum += multiplier * parseInt(num.charAt(i), 10)
    j = (j + 1) % sequence.length
  }
  const remainder = digitSum % 11
  if (remainder === 0 || remainder === 1) return 0
  if (remainder === 10) return 1
  return 11 - remainder
}
