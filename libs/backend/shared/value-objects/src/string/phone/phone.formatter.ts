export function phoneFormatter(phone: string) {
  const digits = phone.replace(/\D/g, '')

  if (!digits) return ''

  return digits
}
