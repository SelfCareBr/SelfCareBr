export function phoneFormatter(phone: string) {
  return phone.replace(/\D/g, '')
}
