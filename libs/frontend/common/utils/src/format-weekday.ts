import { format } from 'date-fns/format'
import { ptBR } from 'date-fns/locale'

import { capitalizeString } from './capitalize-string'

export function formatWeekday(weekday: number, pattern = 'E', locale = ptBR) {
  const referenceDate = new Date(2023, 0, 1)
  const weekdayDate = new Date(referenceDate)
  weekdayDate.setDate(referenceDate.getDate() + weekday)
  return capitalizeString(format(weekdayDate, pattern, { locale }))
}
