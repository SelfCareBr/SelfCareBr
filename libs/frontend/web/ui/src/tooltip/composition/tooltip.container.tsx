import { ComponentPropsWithoutRef } from 'react'

import { twMerge } from 'tailwind-merge'

export function TooltipContainer({
  className,
  children,
  ...props
}: ComponentPropsWithoutRef<'div'>) {
  return (
    <div
      {...props}
      className={twMerge(
        'rounded-xl border border-stroke bg-shape p-6 text-sm text-text shadow-lg',
        className
      )}
    >
      {children}
    </div>
  )
}
