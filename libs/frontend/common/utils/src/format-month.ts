import { formatDate } from './format-date'

export function formatMonth(monthIndex: number, pattern = 'LLLL') {
  const date = new Date()
  date.setMonth(monthIndex)
  return formatDate(date, pattern)
}
