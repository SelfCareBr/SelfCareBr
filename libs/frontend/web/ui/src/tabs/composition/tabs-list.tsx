import React, { ComponentPropsWithRef } from 'react'

import { PropsWithRequiredChildren } from '@frontend/common/types'
import { Tab } from '@headlessui/react'
import { twMerge } from 'tailwind-merge'

import { TabProps } from './tab'

type TabListProps = PropsWithRequiredChildren<Pick<TabProps, 'mode'>> &
  ComponentPropsWithRef<'button'>

export function TabList({ children, mode, className }: TabListProps) {
  return (
    <Tab.List className={twMerge('flex gap-6', className)}>
      {React.Children.map(children, (child) => {
        if (!React.isValidElement<TabProps>(child)) return
        return React.cloneElement(child, {
          mode,
        })
      })}
    </Tab.List>
  )
}
