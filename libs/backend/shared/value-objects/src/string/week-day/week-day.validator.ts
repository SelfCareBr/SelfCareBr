import { WeekDayTypes } from './week-day.vo'

const WEEK_DAYS = Object.values(WeekDayTypes)

export function isWeekDayValid(weekDay: string): boolean {
  if (typeof weekDay !== 'string') return false

  const normalized = weekDay.trim().toLowerCase()

  return WEEK_DAYS.includes(normalized as WeekDayTypes)
}
