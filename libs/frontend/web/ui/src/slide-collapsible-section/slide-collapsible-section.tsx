import { ComponentProps } from 'react'

import { twMerge } from 'tailwind-merge'

import { Collapsible } from '../collapsible/collapsible'

export function SlideCollapsibleSectionTrigger({
  children,
  ...props
}: ComponentProps<typeof Collapsible.Trigger>) {
  return (
    <section className="mt-6 flex w-full gap-2" {...props}>
      <div className="flex w-full items-center justify-between border-b border-b-stroke px-2 py-6">
        <span className="text-2xl font-semibold text-title">{children}</span>

        <Collapsible.Trigger>
          <Collapsible.Chevron />
        </Collapsible.Trigger>
      </div>
    </section>
  )
}

export function SlideCollapsibleSectionContent(props: ComponentProps<typeof Collapsible.Content>) {
  return <Collapsible.Content {...props} className={twMerge('ml-2 mt-4', props.className)} />
}

export const SlideCollapsibleSection = Object.assign(Collapsible.bind({}), {
  Trigger: SlideCollapsibleSectionTrigger,
  Content: SlideCollapsibleSectionContent,
})
