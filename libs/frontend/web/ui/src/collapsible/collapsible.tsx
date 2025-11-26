import { ComponentProps, ComponentPropsWithoutRef, SVGProps } from 'react'

import { useDisclosure } from '@frontend/common/presentation/hooks'
import {
  Collapsible as NativeCollapsible,
  CollapsibleContent as NativeCollapsibleContent,
  CollapsibleTrigger as NativeCollapsibleTrigger,
} from '@radix-ui/react-collapsible'
import { twMerge } from 'tailwind-merge'

import { ChevronDown } from '../icons/icons'

type CollapsibleInstanceProps = Omit<ReturnType<typeof useDisclosure>, 'props'>

type CollapsibleRootInheritedProps = ComponentPropsWithoutRef<typeof NativeCollapsible>

type CollapsibleRootOwnProps = {
  collapsible?: CollapsibleInstanceProps
}

export type CollapsibleRootProps = CollapsibleRootOwnProps & CollapsibleRootInheritedProps

const CollapsibleRoot = ({ collapsible, ...props }: CollapsibleRootProps) => {
  return (
    <NativeCollapsible open={collapsible?.isOpen} onOpenChange={collapsible?.toggle} {...props} />
  )
}

type CollapsibleContentProps = ComponentPropsWithoutRef<typeof NativeCollapsibleContent>

const CollapsibleContent = ({ className, ...props }: CollapsibleContentProps) => {
  return (
    <NativeCollapsibleContent
      {...props}
      className={twMerge(
        'data-[state=closed]:animate-collapse-out data-[state=open]:animate-collapse-in',
        className
      )}
    />
  )
}

const CollapsibleTrigger = ({
  className,
  ...props
}: ComponentProps<typeof NativeCollapsibleTrigger>) => {
  return (
    <NativeCollapsibleTrigger
      {...props}
      className={twMerge('group/collapsible-trigger', className)}
    />
  )
}

const CollapsibleChevron = ({ className, ...props }: SVGProps<SVGSVGElement>) => {
  return (
    <ChevronDown
      {...props}
      className={twMerge(
        'text-primary transition ease-linear group-data-[state=closed]/collapsible-trigger:rotate-0 group-data-[state=open]/collapsible-trigger:rotate-180',
        className
      )}
    />
  )
}

const useInstance = (...args: Parameters<typeof useDisclosure>) => {
  const { props: _props, ...collapsible } = useDisclosure(...args)
  return { collapsible }
}

export const Collapsible = Object.assign(CollapsibleRoot, {
  useInstance,
  Trigger: CollapsibleTrigger,
  Content: CollapsibleContent,
  Chevron: CollapsibleChevron,
})
