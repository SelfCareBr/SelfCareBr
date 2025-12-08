export const maskAnonymousPhone = (phone?: string | null) => {
  if (!phone) return ''

  const digits = phone.match(/\d/g) || []
  if (digits.length < 4) return ''

  const last4 = digits.slice(-4).join('')

  return `+55 (**) *****-${last4}`
}
