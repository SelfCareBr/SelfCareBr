import { ComponentProps, forwardRef } from 'react'

import { Slot } from '@radix-ui/react-slot'
import { IconContext } from 'react-icons'
import { twMerge } from 'tailwind-merge'
import { VariantProps, tv } from 'tailwind-variants'

type IconButtonVariantProps = VariantProps<typeof iconButtonStyle> & {
  asChild?: boolean
  size?: 'base' | 'lg' | 'xlg'
}

type IconButtonOwnProps = {
  asChild?: boolean
  size?: 'base' | 'lg' | 'xlg'
}

type IconButtonInheritedProps = Omit<ComponentProps<'button'>, 'disabled'>

export type IconButtonProps = IconButtonOwnProps & IconButtonVariantProps & IconButtonInheritedProps

const iconSizeMap = {
  base: 'size-6',
  lg: 'size-8',
  xlg: 'size-10',
}

export const IconButtonComponent = forwardRef<HTMLButtonElement, IconButtonProps>(
  (
    { mode, color, size = 'base', isDisabled, className, asChild = false, children, ...props },
    ref
  ) => {
    const Component = asChild ? Slot : 'button'

    return (
      <IconContext.Provider value={{ className: iconSizeMap[size] }}>
        <Component
          {...props}
          ref={ref}
          className={twMerge(iconButtonStyle({ mode, color, isDisabled }), className)}
          disabled={isDisabled}
        >
          {children}
        </Component>
      </IconContext.Provider>
    )
  }
)

const iconButtonStyle = tv({
  base: 'flex items-center justify-center rounded-xl p-2 text-white duration-300 ease-in-out',
  variants: {
    mode: {
      contained: '',
      outlined: 'border',
      dashed: 'border-2 border-dashed',
      transparent: 'bg-none text-primary hover:bg-text-light/5 active:bg-text-light/10',
    },
    color: {
      primary: {},
    },
    isDisabled: {
      true: {},
    },
  },
  compoundVariants: [
    {
      mode: 'contained',
      color: 'primary',
      className: 'bg-primary text-white hover:bg-primary/70 active:bg-primary/35',
    },
    {
      mode: ['outlined', 'dashed'],
      color: 'primary',
      className:
        'border-stroke text-primary hover:border-stroke hover:text-primary/40 active:border-stroke active:text-primary/50',
    },
    {
      mode: 'transparent',
      color: 'primary',
      className: 'text-primary',
    },
    {
      mode: 'transparent',
      isDisabled: true,
      className: 'opacity-50 hover:bg-transparent active:bg-transparent',
    },
  ],
  defaultVariants: {
    mode: 'contained',
    color: 'primary',
    radius: 'rounded-full',
  },
})
