import { format } from 'date-fns/format'
import { ptBR } from 'date-fns/locale/pt-BR'

import { isValidDate } from './is-valid-date'

export function formatDate(date: Date | string | undefined, pattern: string, locale = ptBR) {
  if (!date) return ''

  if (typeof date === 'string') {
    date = new Date(date)
    if (!isValidDate(date)) return ''
  }

  return format(date, pattern, { locale })
}
