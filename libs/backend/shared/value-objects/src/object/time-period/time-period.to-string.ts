import { TimePeriodType } from './time-period.vo'

export function timePeriodToString(value: TimePeriodType): string {
  const start = value.start
  const end = value.end

  return `de ${start} até ${end}`
}
