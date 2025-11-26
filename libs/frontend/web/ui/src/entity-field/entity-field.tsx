import { ComponentPropsWithRef } from 'react'

import { PropsWithRequiredChildren } from '@frontend/common/types'
import { twMerge } from 'tailwind-merge'

type EntityFieldProps = PropsWithRequiredChildren &
  ComponentPropsWithRef<'div'> & {
    label: string
  }

export function EntityField({ label, children, className }: EntityFieldProps) {
  return (
    <div
      className={twMerge(
        'grid grid-cols-2 items-center justify-between border-b border-b-stroke py-6 px-2',
        className
      )}
    >
      <span className="text-sm text-text">{label}</span>

      <span className="text-base text-text">{children}</span>
    </div>
  )
}
