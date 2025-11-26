/* eslint-disable react/jsx-newline */
import React, { useState } from 'react'

import { formatDate } from '@frontend/common/utils'
import { ptBR } from 'date-fns/locale/pt-BR'
import { DayPicker } from 'react-day-picker'

type DueDateRangeProps = {
  startDate: Date | null
  endDate: Date | null
  onStartDateChange: (date: Date | null) => void
  onEndDateChange: (date: Date | null) => void
  isValidDate: boolean
}

export function DueDateRange({
  startDate,
  endDate,
  onStartDateChange,
  onEndDateChange,
}: DueDateRangeProps) {
  const [isStartDatePickerOpen, setIsStartDatePickerOpen] = useState(false)
  const [isEndDatePickerOpen, setIsEndDatePickerOpen] = useState(false)

  const handleStartDateSelect = (date: Date | undefined) => {
    onStartDateChange(date || null)
    setIsStartDatePickerOpen(false)
  }

  const handleEndDateSelect = (date: Date | undefined) => {
    onEndDateChange(date || null)
    setIsEndDatePickerOpen(false)
  }

  return (
    <div className="flex h-10 w-[580px] items-center justify-center gap-2 rounded-full border border-stroke p-2">
      <span className="text-base text-dark-gray">
        Vencimento (
        <button
          onClick={() => setIsStartDatePickerOpen(!isStartDatePickerOpen)}
          className="hover:underline focus:outline-none"
        >
          {startDate ? formatDate(startDate, 'dd/MM/yyyy') : '--'}
        </button>
        {isStartDatePickerOpen && (
          <div className="absolute z-10">
            <DayPicker
              required={false}
              mode="single"
              style={{ height: '22rem' }}
              selected={startDate || undefined}
              locale={ptBR}
              captionLayout="dropdown"
              onSelect={handleStartDateSelect}
              className="rounded-lg border border-primary/10 bg-shape p-6"
            />
          </div>
        )}
        -
        <button
          onClick={() => setIsEndDatePickerOpen(!isEndDatePickerOpen)}
          className="hover:underline focus:outline-none"
        >
          {endDate ? formatDate(endDate, 'dd/MM/yyyy') : '--'}
        </button>
        {isEndDatePickerOpen && (
          <div className="absolute z-10">
            <DayPicker
              mode="single"
              locale={ptBR}
              style={{ height: '22rem' }}
              captionLayout="dropdown"
              selected={endDate || undefined}
              onSelect={handleEndDateSelect}
              className="rounded-lg border border-primary/10 bg-shape p-6"
            />
          </div>
        )}
        )
      </span>
    </div>
  )
}
