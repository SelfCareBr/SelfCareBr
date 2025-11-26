import { TimePeriodType } from './time-period.vo'

const TIME_FORMAT_REGEX = /^([01]\d|2[0-3]):[0-5]\d$/

export function isTimePeriodValid(period: TimePeriodType): boolean {
  if (
    typeof period !== 'object' ||
    typeof period.start !== 'string' ||
    typeof period.end !== 'string'
  )
    return false

  if (!isValidTime(period.start) || !isValidTime(period.end)) return false

  if (!(Object.keys(period).length === 2)) return false

  if (period.start >= period.end) return false

  return true
}

function isValidTime(value: string): boolean {
  return (
    TIME_FORMAT_REGEX.test(value) &&
    !value.includes('[') &&
    !value.includes(']') &&
    !value.includes('`') &&
    !value.includes('\\')
  )
}
