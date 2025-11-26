import { ValueRange } from '@frontend/common/types'
import { isValidDate, parseDate } from '@frontend/common/utils'
import { type DateRange as DayPickerDateRange } from 'react-day-picker'

export function parseSingleDate(
  value: string | undefined,
  pattern = 'dd/MM/yyyy'
): Date | undefined {
  if (!value) return undefined
  const parsedDate = parseDate(value, pattern)
  if (!isValidDate(parsedDate)) return undefined
  return parsedDate
}

export function parseRangeDate(
  value: ValueRange<string> | undefined,
  pattern = 'dd/MM/yyyy'
): DayPickerDateRange | undefined {
  if (!value) return undefined
  const parsedRangeDate: DayPickerDateRange = { from: undefined }
  if (!value.from) return parsedRangeDate
  const parsedFrom = parseDate(value.from, pattern)
  if (!isValidDate(parsedFrom)) return parsedRangeDate
  parsedRangeDate.from = parsedFrom
  if (!value.to) return parsedRangeDate
  const parsedTo = parseDate(value.to, pattern)
  if (!isValidDate(parsedTo)) return parsedRangeDate
  parsedRangeDate.to = parsedTo
  return parsedRangeDate
}
