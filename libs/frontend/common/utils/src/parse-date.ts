import { parse } from 'date-fns/parse'

export function parseDate(date: string, pattern: string) {
  return parse(date, pattern, new Date())
}
