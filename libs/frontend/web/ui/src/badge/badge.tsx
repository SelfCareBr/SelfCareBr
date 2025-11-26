import React, { ComponentPropsWithoutRef } from 'react'

import { twMerge } from 'tailwind-merge'

export type BadgeComponentProps = ComponentPropsWithoutRef<'div'>

export function BadgeComponent({ className, children }: BadgeComponentProps) {
  return (
    <div
      className={twMerge(
        'flex items-center gap-2 rounded bg-primary px-2 py-1 text-sm text-white',
        className
      )}
    >
      {children}
    </div>
  )
}
