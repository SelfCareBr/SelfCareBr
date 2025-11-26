import { ComponentPropsWithRef, forwardRef, Ref } from 'react'

import { twMerge } from 'tailwind-merge'

type InputComponentOnChangeData = {
  event: React.ChangeEvent<HTMLInputElement>
}

type InputComponentInheritedProps = Omit<
  ComponentPropsWithRef<'input'>,
  'onChange' | 'onBlur' | 'disabled'
>

type InputComponentOwnProps<T = unknown> = {
  value: T
  onChange?: (value: T, data: InputComponentOnChangeData) => void
  onBlur?: (value: T, data: InputComponentOnChangeData) => void
  isDisabled?: boolean
  mask?: {
    apply: (value: T) => string
    restore: (value: string) => T
  }
}

export type InputComponentProps<T> = InputComponentOwnProps<T> & InputComponentInheritedProps

function InputComponentWithoutRef<T>(
  { className, value, onChange, onBlur, isDisabled, mask, ...rest }: InputComponentProps<T>,
  ref: Ref<HTMLInputElement>
) {
  const resolvedValue = mask ? mask.apply(value) : value

  const getMaskedHandler = (fn?: (value: T, data: InputComponentOnChangeData) => void) => {
    return (event: React.ChangeEvent<HTMLInputElement>) => {
      if (mask) {
        fn?.(mask.restore(event.target.value), { event })
      } else {
        fn?.(event.target.value as T, { event })
      }
    }
  }

  return (
    <input
      ref={ref}
      value={resolvedValue}
      onChange={getMaskedHandler(onChange)}
      onBlur={getMaskedHandler(onBlur)}
      className={twMerge('w-full bg-transparent outline-none', className)}
      disabled={isDisabled}
      {...rest}
    />
  )
}

export const InputComponent = forwardRef(InputComponentWithoutRef<any>)
