import { forwardRef, Fragment, useRef } from 'react'

import { PropsWithRequiredChildren } from '@frontend/common/types'
import { assignLocalAndForwardedRefs } from '@frontend/common/utils'
import { Menu, Transition } from '@headlessui/react'
import { twMerge } from 'tailwind-merge'

export type DropdownItemsProps = PropsWithRequiredChildren<{
  align?: 'right' | 'left'
}>

export const DropdownItems = forwardRef<HTMLDivElement, DropdownItemsProps>(
  ({ align = 'right', children }, ref) => {
    const localRef = useRef<HTMLDivElement | null>(null)

    const alignHelper = {
      right: 'right-0',
      left: 'left-0',
    }

    return (
      <Transition
        as={Fragment}
        enter="transition ease-out duration-100"
        enterFrom="transform opacity-0 scale-95"
        enterTo="transform opacity-100 scale-100"
        leave="transition ease-in duration-75"
        leaveFrom="transform opacity-100 scale-100"
        leaveTo="transform opacity-0 scale-95"
        afterEnter={() =>
          localRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'end' })
        }
      >
        <Menu.Items
          ref={assignLocalAndForwardedRefs(localRef, ref)}
          className={twMerge('absolute z-50 pb-2', alignHelper[align])}
        >
          <div className="rounded-md bg-shape p-1 shadow-md focus:outline-primary/30">
            {children}
          </div>
        </Menu.Items>
      </Transition>
    )
  }
)
