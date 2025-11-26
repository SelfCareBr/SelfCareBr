import { ComponentProps, createContext, MouseEvent, useContext } from 'react'

import { useDisclosure } from '@frontend/common/presentation/hooks'
import { PropsWithRequiredChildren, WithSlotComponent } from '@frontend/common/types'
import { Slot } from '@radix-ui/react-slot'
import { ptBR } from 'date-fns/locale/pt-BR'
import { DayPicker, DayPickerProps, Modifiers } from 'react-day-picker'

import { Dialog } from '../dialog/dialog'
import {
  makeRangeFormattedOnSelect,
  makeSingleFormattedOnSelect,
} from './utils/make-formatted-on-select'
import { parseRangeDate, parseSingleDate } from './utils/parse-date'
import { withEndOfToDate } from './utils/with-end-of-day-on-select'

type DatePickerInstanceProps = ReturnType<typeof useDisclosure>

type DatePickerContextProps = {
  datePicker: DatePickerInstanceProps
  datePickerProps: DayPickerProps
}

const DatePickerContext = createContext({} as DatePickerContextProps)

type DatePickerProviderProps = Omit<DatePickerContextProps, 'datePicker' | 'datePickerProps'> &
  Partial<Pick<DatePickerContextProps, 'datePicker'>> &
  PropsWithRequiredChildren &
  DayPickerProps

export const DatePickerProvider = (props: DatePickerProviderProps) => {
  const { datePicker, children, ...datePickerProps } = props

  const { datePicker: internalDatePicker } = useInstance()

  return (
    <DatePickerContext.Provider
      value={{
        datePicker: datePicker ?? internalDatePicker,
        datePickerProps,
      }}
    >
      {children}
    </DatePickerContext.Provider>
  )
}

type DatePickerTriggerProps = WithSlotComponent & ComponentProps<'button'>

export function DatePickerTrigger({ asChild, onClick, ...props }: DatePickerTriggerProps) {
  const { datePicker } = useContext(DatePickerContext)

  const Component = asChild ? Slot : 'button'

  const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
    datePicker.open()
    if (onClick) onClick(e)
  }

  return <Component {...props} onClick={handleClick} />
}

export function DatePickerDialog() {
  const { datePicker, datePickerProps } = useContext(DatePickerContext)

  const handleDayClick = (
    ...args: [date: Date, modifiers: Modifiers, e: MouseEvent<Element, globalThis.MouseEvent>]
  ) => {
    if (datePickerProps.mode === 'single') {
      datePicker.close()
    }
    datePickerProps.onDayClick?.(...args)
  }

  return (
    <Dialog
      isOpen={datePicker.isOpen}
      onClose={datePicker.close}
      className="z-[99] flex justify-center pb-6"
    >
      <DayPicker
        locale={ptBR}
        captionLayout="dropdown"
        endMonth={new Date(new Date().getFullYear() + 100, 0)}
        {...datePickerProps}
        onDayClick={handleDayClick}
      />
    </Dialog>
  )
}

export function useInstance() {
  const datePicker = useDisclosure()
  return { datePicker }
}

export const DatePicker = Object.assign(DatePickerProvider, {
  Trigger: DatePickerTrigger,
  Dialog: DatePickerDialog,
  useInstance,
  parseSingleDate,
  parseRangeDate,
  withEndOfToDate,
  makeSingleFormattedOnSelect,
  makeRangeFormattedOnSelect,
})
