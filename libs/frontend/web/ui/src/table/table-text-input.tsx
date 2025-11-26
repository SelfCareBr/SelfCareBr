import { ComponentPropsWithoutRef, KeyboardEvent, Ref, forwardRef } from 'react'

import { WithSlotComponent } from '@frontend/common/types'
import { Slot } from '@radix-ui/react-slot'
import { twMerge } from 'tailwind-merge'

import { Table } from './table'
import { getStyles } from './table-styles'

type TableDataTextInputInheritedProps = WithSlotComponent & ComponentPropsWithoutRef<'input'>

type TableDataTextInputOwnProps = {
  onUpdate?: () => void
}

type TableDataTextInputProps = TableDataTextInputOwnProps & TableDataTextInputInheritedProps

function TableDataTextInputWithoutRef(
  { className, asChild, onUpdate, ...props }: TableDataTextInputProps,
  ref: Ref<HTMLInputElement>
) {
  const Component = asChild ? Slot : 'input'

  const { dataInputRef, initialValue, setValue } = Table.useData()

  const handleBlur = () => {
    setValue(initialValue)
  }

  function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter') {
      onUpdate?.()
      dataInputRef.current?.blur()
    }

    if (e.key === 'Escape') {
      setValue(initialValue)
      dataInputRef.current?.blur()
    }
  }

  return (
    <Component
      ref={ref}
      {...props}
      className={twMerge(getStyles().dTextInput(), className)}
      onChange={(e) => setValue(e.target.value)}
      onBlur={handleBlur}
      onKeyDown={handleKeyDown}
    />
  )
}

export const TableDataTextInput = forwardRef(TableDataTextInputWithoutRef)
