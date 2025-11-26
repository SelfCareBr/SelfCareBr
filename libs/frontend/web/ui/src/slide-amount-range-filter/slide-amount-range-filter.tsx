import { useState } from 'react'

import { ValueRange } from '@frontend/common/types'
import { currencyMask } from '@frontend/common/utils'
import { tv } from 'tailwind-variants'

import { InputComponent } from '../input-component/input-component'

export type SlideAmountRangeFilterProps = {
  value: ValueRange<number>
  onChange: (value: ValueRange<number>) => void
}

export function SlideAmountRangeFilter({ value, onChange }: SlideAmountRangeFilterProps) {
  const { input, inputContainer } = getStyles()

  const [localValue, setLocalValue] = useState(value)

  const handleFromChange = (from: number) => {
    setLocalValue({ ...localValue, from })
  }

  const handleFromBlur = (from: number) => {
    if (!value.to) {
      setLocalValue({ from, to: from })
      onChange({ from, to: from })
      return
    }

    if (from > value.to) {
      setLocalValue({ ...localValue, from: value.from })
      return
    }
    onChange({ ...value, from })
  }

  const handleToChange = (to: number) => {
    setLocalValue({ ...localValue, to })
  }

  const handleToBlur = (to: number) => {
    if (value.from && to < value.from) {
      setLocalValue({ ...localValue, to: value.to })
      return
    }
    onChange({ ...value, to })
  }

  return (
    <div className="flex w-full items-center gap-2">
      <div className={inputContainer()}>
        <span>De:</span>

        <InputComponent
          value={localValue.from}
          onChange={handleFromChange}
          onBlur={handleFromBlur}
          mask={currencyMask()}
          className={input()}
        />
      </div>

      <div className={inputContainer()}>
        <span>Até:</span>

        <InputComponent
          value={localValue.to}
          onChange={handleToChange}
          onBlur={handleToBlur}
          mask={currencyMask()}
          className={input()}
        />
      </div>
    </div>
  )
}

const getStyles = tv({
  slots: {
    inputContainer: 'flex flex-1 items-center gap-2',
    input: 'w-full rounded-lg border p-3 outline-none focus:border-primary',
  },
})
