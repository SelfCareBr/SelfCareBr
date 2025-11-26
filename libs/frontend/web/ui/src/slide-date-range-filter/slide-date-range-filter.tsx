import { MouseEvent } from 'react'

import { ValueRange } from '@frontend/common/types'
import { formatDate } from '@frontend/common/utils'
import { twMerge } from 'tailwind-merge'

import { ButtonComponent } from '../button/button-component'
import { DatePicker } from '../date-picker/date-picker'
import { ChevronDown, XCircle } from '../icons/icons'

type SlideDateRangeFilterProps = {
  selected: ValueRange<Date> | undefined
  onSelect: (value: ValueRange<Date> | undefined) => void
}

export function SlideDateRangeFilter({
  selected = { from: undefined },
  onSelect,
}: SlideDateRangeFilterProps) {
  const { datePicker } = DatePicker.useInstance()
  const { from, to } = selected

  const formattedFrom = formatDate(from, 'dd/MM/yyyy')
  const formattedTo = formatDate(to, 'dd/MM/yyyy')

  const getDatePickerTriggerButtonTitle = () => {
    if (!from) return 'Selecionar Data'
    if (!to) return `Data (${formattedFrom})`
    return `Data (${formattedFrom} - ${formattedTo})`
  }

  const handleCloseIconClick = (e: MouseEvent<HTMLSpanElement>) => {
    e.stopPropagation()
    onSelect(undefined)
  }

  return (
    <DatePicker
      mode="range"
      datePicker={datePicker}
      selected={{ from, to }}
      onSelect={DatePicker.withEndOfToDate(onSelect)}
      disabled={{ after: new Date() }}
      footer={
        <ButtonComponent className="ml-auto mt-6" isDisabled={!to} onClick={datePicker.close}>
          Confirmar
        </ButtonComponent>
      }
    >
      <DatePicker.Trigger asChild>
        <button
          className={twMerge(
            'flex w-full items-center gap-2 rounded-full border border-stroke px-4 py-2 font-medium default-list-item-hover',
            from ? 'justify-start' : 'justify-center'
          )}
        >
          <span>{getDatePickerTriggerButtonTitle()}</span>

          <span>
            <ChevronDown className="size-6" />
          </span>

          {!!from && (
            <span className="ml-auto" onClick={handleCloseIconClick}>
              <XCircle className="size-6 text-warning" />
            </span>
          )}
        </button>
      </DatePicker.Trigger>

      <DatePicker.Dialog />
    </DatePicker>
  )
}
