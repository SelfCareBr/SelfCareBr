import { formatDate } from './format-date'

const ISO_REGEX = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/

const format = (v?: string) => {
  if (!v) return ''

  v = v.replace(/\D/g, '')

  if (v.length <= 2) {
    v = v.replace(/^(\d{2})/, '$1')
  } else if (v.length <= 4) {
    v = v.replace(/^(\d{2})(\d{2})/, '$1/$2')
  } else if (v.length <= 8) {
    v = v.replace(/^(\d{2})(\d{2})(\d{0,4})/, '$1/$2/$3')
  } else if (ISO_REGEX.test(v)) {
    v = formatDate(v, 'dd/MM/yyyy')
  } else {
    v = v.slice(0, 10)
  }

  return v
}

export const dateMask = {
  apply: format,
  restore: format,
}
