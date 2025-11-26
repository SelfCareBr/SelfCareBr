export function cnpjFormatter(cnpj: string) {
  const cnpjFormatted = cnpj.trim().replaceAll('.', '').replace('-', '')
  return cleanCnpj(cnpjFormatted)
}

function cleanCnpj(cnpj: string) {
  return cnpj.replace(/\D/g, '')
}
