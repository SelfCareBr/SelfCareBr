import { WeekDayTypes } from './week-day.vo'

export function isWeekDayValid(weekDay: string): boolean {
  return Object.values(WeekDayTypes).includes(weekDay as WeekDayTypes)
}
