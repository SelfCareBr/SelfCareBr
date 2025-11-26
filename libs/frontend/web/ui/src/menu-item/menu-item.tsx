import { ComponentPropsWithoutRef } from 'react'

import { isFunction } from '@frontend/common/utils'
import { IconContext } from 'react-icons'
import { twMerge } from 'tailwind-merge'

import { ChevronRight } from '../icons/icons'

export type MenuItemProps = ComponentPropsWithoutRef<'button'> & {
  title: string
  icon?: React.ReactNode
}

export function MenuItem({ icon, onClick, title, className, ...rest }: MenuItemProps) {
  const isClickable = isFunction(onClick)

  return (
    <button
      className={twMerge(
        'border-b border-b-stroke py-6 active:bg-black/10 w-full flex items-center justify-between',
        isClickable && 'cursor-pointer default-list-item-hover',
        className
      )}
      onClick={onClick}
      {...rest}
    >
      <IconContext.Provider value={{ className: 'h-12 w-12 text-text flex' }}>
        <div className="flex items-center justify-between py-6">
          <div className="flex items-center gap-4">
            {icon}

            <h2 className="text-base tracking-widest text-text">{title}</h2>
          </div>
        </div>
      </IconContext.Provider>

      {isClickable && <ChevronRight className="size-6 text-primary" />}
    </button>
  )
}
