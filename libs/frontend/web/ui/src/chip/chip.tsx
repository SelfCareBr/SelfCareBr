import { ComponentProps } from 'react'

import { twMerge } from 'tailwind-merge'

import { Close } from '../icons/icons'

type ChipProps = ComponentProps<'div'> & {
  onDelete?: () => void
}

export function Chip({ children, onDelete, ...props }: ChipProps) {
  return (
    <div
      {...props}
      className={twMerge(
        'inline-flex max-w-full items-center gap-2 rounded-full bg-stroke px-3 py-1 text-sm break-words whitespace-normal',
        props.className
      )}
    >
      {children}

      {onDelete ? (
        <span className="cursor-pointer" onClick={onDelete}>
          <Close className="size-6" />
        </span>
      ) : null}
    </div>
  )
}
