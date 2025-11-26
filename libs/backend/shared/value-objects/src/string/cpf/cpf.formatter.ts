export function cpfFormatter(cpf: string) {
  const cpfFormatted = cpf.trim().replaceAll('.', '').replace('-', '')
  return cleanCpf(cpfFormatted)
}

function cleanCpf(cpf: string) {
  return cpf.replace(/\D/g, '')
}
