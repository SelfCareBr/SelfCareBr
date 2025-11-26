import React, { ComponentPropsWithRef, MouseEvent, forwardRef } from 'react'

import { isFunction } from '@frontend/common/utils'
import { Slot, Slottable } from '@radix-ui/react-slot'
import { IconContext } from 'react-icons'
import { twMerge } from 'tailwind-merge'
import { VariantProps, tv } from 'tailwind-variants'

import { Spinner } from '../spinner/spinner'

export type ButtonProps = Omit<ComponentPropsWithRef<'button'>, 'disabled'> &
  VariantProps<typeof buttonStyle> & {
    isLoading?: boolean
    startIcon?: React.ReactNode
    endIcon?: React.ReactNode
    fullWidth?: boolean
    isDisabled?: boolean
    asChild?: boolean
    mode?: 'contained' | 'outlined' | 'soft' | 'transparent'
  }

export const ButtonComponent = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      children,
      isLoading,
      startIcon,
      endIcon,
      color,
      fullWidth,
      isDisabled,
      asChild,
      className,
      onClick,
      mode,
      ...props
    },
    ref
  ) => {
    const Component = asChild ? Slot : 'button'

    const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
      if (isDisabled || isLoading) return
      if (isFunction(onClick)) onClick(e)
    }

    const { root, spinner } = buttonStyle({ mode, isDisabled, fullWidth, color })

    const resolvedChildren =
      asChild && React.isValidElement(children) ? (
        React.cloneElement(
          children,
          undefined,
          <span className="text-nowrap">{children.props.children}</span>
        )
      ) : (
        <span className="text-nowrap">{children}</span>
      )

    return (
      <IconContext.Provider value={{ className: 'size-6' }}>
        <Component
          ref={ref}
          className={twMerge(root(), className)}
          disabled={isDisabled}
          onClick={handleClick}
          data-testid="button-root"
          {...props}
        >
          {isLoading ? (
            <Spinner aria-live="polite" aria-label="Carregando" size="sm" className={spinner()} />
          ) : (
            startIcon
          )}

          <Slottable>{resolvedChildren}</Slottable>

          {endIcon}
        </Component>
      </IconContext.Provider>
    )
  }
)

const buttonStyle = tv({
  slots: {
    root: 'flex min-w-28 cursor-pointer select-none items-center justify-center gap-2 text-nowrap rounded-xl px-4 py-2 font-medium duration-75 ease-in-out',
    spinner: 'fill-white text-white/15',
  },
  variants: {
    mode: {
      contained: {
        root: '',
      },
      outlined: {
        root: '',
        spinner: '',
      },
      soft: {
        root: '',
        spinner: '',
      },
      transparent: {
        root: 'min-w-min p-0 underline-offset-2 hover:underline',
      },
    },
    isDisabled: {
      true: { root: 'pointer-events-auto cursor-default' },
    },
    fullWidth: {
      true: { root: 'w-full' },
    },
    color: {
      primary: {
        root: '',
      },
      'dark-gray': {
        root: '',
      },
      main: {
        root: '',
      },
      destructive: {
        root: '',
      },
      stroke: {
        root: '',
      },
    },
  },
  compoundVariants: [
    {
      mode: 'contained',
      color: 'primary',
      class: { root: 'bg-primary text-white hover:bg-primary/70 active:bg-primary/50' },
    },
    {
      mode: 'contained',
      color: 'primary',
      isDisabled: true,
      class: {
        root: 'bg-primary/35 hover:bg-primary/35 active:bg-primary/35',
      },
    },
    {
      mode: 'contained',
      color: 'destructive',
      class: {
        root: 'bg-warning text-white hover:bg-warning/70 active:bg-warning/50',
      },
    },
    {
      mode: 'contained',
      color: 'destructive',
      isDisabled: true,
      class: {
        root: 'bg-warning/35 hover:bg-warning/35 active:bg-warning/35',
      },
    },
    {
      mode: 'contained',
      color: 'dark-gray',
      class: {
        root: 'bg-dark-gray text-white hover:bg-dark-gray/70 active:bg-black/50',
        spinner: 'fill:text-white text-white/20',
      },
    },
    {
      mode: 'contained',
      color: 'main',
      class: {
        root: 'bg-main text-white hover:bg-main/70 active:bg-black/50',
        spinner: 'fill:text-white text-white/20',
      },
    },
    {
      mode: 'contained',
      color: 'main',
      isDisabled: true,
      class: {
        root: 'bg-main/35 hover:bg-main/35 active:bg-black/35',
      },
    },
    {
      mode: 'soft',
      color: 'primary',
      class: {
        root: 'bg-primary/10 text-primary hover:bg-primary/20 active:bg-primary/30',
        spinner: 'fill-primary text-primary/25',
      },
    },
    {
      mode: 'soft',
      color: 'primary',
      isDisabled: true,
      class: {
        root: 'bg-dark-gray/15 text-white hover:bg-dark-gray/15 active:bg-dark-gray/15',
      },
    },

    {
      mode: 'outlined',
      color: 'primary',
      class: {
        root: 'border border-stroke text-primary hover:border-stroke hover:text-primary/40 active:border-stroke active:text-primary/50',
        spinner: 'fill-primary text-primary/25',
      },
    },
    {
      mode: 'outlined',
      color: 'destructive',
      class: {
        root: 'border border-warning text-warning hover:border-warning/70 hover:text-warning/70 active:border-warning/50 active:text-warning/50',
        spinner: 'fill-warning text-warning/25',
      },
    },
    {
      mode: 'outlined',
      color: 'dark-gray',
      class: {
        root: 'border border-dark-gray text-dark-gray hover:border-dark-gray/70 hover:text-dark-gray/70 active:border-dark-gray/50 active:text-dark-gray/50',
        spinner: 'fill-dark-gray text-dark-gray/25',
      },
    },
    {
      mode: 'outlined',
      color: 'main',
      class: {
        root: 'border border-main text-main hover:border-main/70 hover:text-main/70 active:border-main/50 active:text-main/50',
        spinner: 'fill-main text-main/25',
      },
    },
    {
      mode: 'outlined',
      isDisabled: true,
      class: {
        root: 'border-dark-gray/30 text-dark-gray/30 hover:border-dark-gray/30 hover:text-dark-gray/30 active:border-dark-gray/30 active:text-dark-gray/30',
      },
    },
    {
      mode: 'transparent',
      color: 'primary',
      class: {
        root: 'text-primary',
        spinner: 'fill-primary text-primary/20',
      },
    },
    {
      mode: 'transparent',
      color: 'destructive',
      class: {
        root: 'text-warning',
        spinner: 'fill-warning text-warning/20',
      },
    },
    {
      mode: 'transparent',
      color: 'dark-gray',
      class: {
        root: 'text-dark-gray',
        spinner: 'fill-dark-gray text-dark-gray/20',
      },
    },
    {
      mode: 'transparent',
      color: 'main',
      class: {
        root: 'text-main',
        spinner: 'fill-main text-main/20',
      },
    },
    {
      mode: 'transparent',
      isDisabled: true,
      class: {
        root: 'text-dark-gray/30 hover:no-underline',
      },
    },
  ],
  defaultVariants: {
    color: 'primary',
    mode: 'contained',
    fullWidth: false,
  },
})
