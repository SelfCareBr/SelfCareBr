import { PropsWithRequiredChildren } from '@frontend/common/types'
import { Tab } from '@headlessui/react'
import { twMerge } from 'tailwind-merge'

type TabPainelPainelProps = PropsWithRequiredChildren & { className?: string }

export function TabPanel({ children, className }: TabPainelPainelProps) {
  return (
    <Tab.Panel className={twMerge('flex items-center justify-between', className)}>
      {children}
    </Tab.Panel>
  )
}
