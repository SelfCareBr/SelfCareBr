export const maskAnonymousPhone = (phone: string) => {
  const digits = phone.match(/\d/g) || []

  const last4 = digits.slice(-4).join('')

  return `+55 (**) *****-${last4}`
}
