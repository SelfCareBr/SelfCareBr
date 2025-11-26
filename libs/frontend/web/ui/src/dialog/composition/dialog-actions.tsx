import { PropsWithRequiredChildren } from '@frontend/common/types'
import { twMerge } from 'tailwind-merge'

type DialogActionsProps = PropsWithRequiredChildren & {
  alignItems?: 'center' | 'right' | 'left'
}

export function DialogActions({ children, alignItems = 'right' }: DialogActionsProps) {
  const alignItemsHelper = {
    right: 'justify-end',
    left: 'justify-start',
    center: 'justify-center',
  }

  return (
    <div className={twMerge('mt-6 flex gap-4 items', alignItemsHelper[alignItems])}>{children}</div>
  )
}
