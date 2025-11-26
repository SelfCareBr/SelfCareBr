import { ComponentPropsWithoutRef, Fragment } from 'react'

import { Tab as HeadlessTab } from '@headlessui/react'
import { Slot, Slottable } from '@radix-ui/react-slot'
import { VariantProps, tv } from 'tailwind-variants'

export type TabProps = ComponentPropsWithoutRef<'button'> & {
  startIcon?: React.ReactNode
  asChild?: boolean
  isDisabled?: boolean
} & VariantProps<typeof tabStyle>

export function Tab({
  mode = 'outlined',
  startIcon,
  asChild,
  isDisabled,
  children,
  ...props
}: TabProps) {
  const hasStartIcon = !!startIcon
  const Component = asChild ? Slot : 'button'

  return (
    <HeadlessTab as={Fragment}>
      {({ selected }) => (
        <Component
          disabled={isDisabled}
          className={tabStyle({ mode, selected, isDisabled, hasStartIcon })}
          {...props}
        >
          {hasStartIcon && startIcon}

          <Slottable>{children}</Slottable>
        </Component>
      )}
    </HeadlessTab>
  )
}

const tabStyle = tv({
  base: 'bg-transparent text-text-light outline-none',
  variants: {
    mode: {
      outlined: 'pb-4 ',
      rounded: '',
    },
    selected: {
      true: '',
    },
    hasStartIcon: {
      true: '',
    },
    isDisabled: {
      true: '',
    },
  },
  compoundVariants: [
    {
      mode: 'outlined',
      selected: true,
      class: 'border-b-2 border-primary text-primary',
    },
    {
      mode: 'outlined',
      isDisabled: true,
      class: 'cursor-not-allowed opacity-50',
    },
    {
      mode: 'rounded',
      selected: true,
      class: 'rounded-3xl bg-primary p-2 text-white',
    },
    {
      hasStartIcon: true,
      class: 'flex items-center justify-center gap-1',
    },
  ],
})
