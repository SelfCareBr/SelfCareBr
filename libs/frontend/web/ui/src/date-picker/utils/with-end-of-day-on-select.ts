import { ValueRange } from '@frontend/common/types'
import { endOfDay } from 'date-fns/endOfDay'

export const withEndOfToDate = (onSelect: (value: ValueRange<Date> | undefined) => void) => {
  return (value: ValueRange<Date> | undefined) => {
    if (value?.to) {
      onSelect({ ...value, to: endOfDay(value.to) })
      return
    }
    onSelect(value)
  }
}
