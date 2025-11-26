export function phoneToString(value: string): string {
  const phone = value.replace(/[^\d]/g, '')
  return phone.replace(/(\d{2})(\d{2})(\d{5})(\d{4})/, '+$1 ($2) $3-$4')
}
