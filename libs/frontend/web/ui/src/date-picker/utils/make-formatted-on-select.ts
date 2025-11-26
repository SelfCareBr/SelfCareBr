import { ValueRange } from '@frontend/common/types'
import { formatDate } from '@frontend/common/utils'
import { OnSelectHandler } from 'react-day-picker'
import { type DateRange as DayPickerDateRange } from 'react-day-picker'

export function makeSingleFormattedOnSelect(
  onSelect: (value: string | undefined) => void,
  pattern = 'dd/MM/yyyy'
): OnSelectHandler<Date | undefined> {
  return (value) => {
    if (!value) return onSelect(undefined)
    onSelect(formatDate(value, pattern))
  }
}

export function makeRangeFormattedOnSelect(
  onSelect: (value: ValueRange<string> | undefined) => void,
  pattern = 'dd/MM/yyyy'
): OnSelectHandler<DayPickerDateRange | undefined> {
  return (value) => {
    if (!value) return onSelect(undefined)
    const formattedDateRange: ValueRange<string> | undefined = { from: undefined }
    if (!value.from) return onSelect(formattedDateRange)
    const formattedFrom = formatDate(value.from, pattern)
    formattedDateRange.from = formattedFrom
    if (!value.to) return onSelect(formattedDateRange)
    const formattedTo = formatDate(value.to, pattern)
    formattedDateRange.to = formattedTo
    return onSelect(formattedDateRange)
  }
}
