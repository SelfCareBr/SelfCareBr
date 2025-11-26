import { PropsWithRequiredChildren } from '@frontend/common/types'
import { Tab } from '@headlessui/react'

export type TabPanelsProps = PropsWithRequiredChildren<{
  className?: string
}>

export function TabPanels({ className, children }: TabPanelsProps) {
  return <Tab.Panels className={className}>{children}</Tab.Panels>
}
