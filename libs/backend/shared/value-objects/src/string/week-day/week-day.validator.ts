import { WeekDayTypes } from './week-day.vo'

export function isWeekDayValid(weekDay: string): boolean {
  if (typeof weekDay !== 'string') return false

  const normalized = weekDay.trim().toLowerCase()

  return Object.values(WeekDayTypes).includes(normalized as WeekDayTypes)
}
