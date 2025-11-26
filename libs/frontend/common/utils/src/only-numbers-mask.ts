const mask = (v: string | undefined) => {
  if (!v) return ''
  return v.replace(/\D/g, '')
}

export const onlyNumbersMask = {
  apply: mask,
  restore: mask,
}
