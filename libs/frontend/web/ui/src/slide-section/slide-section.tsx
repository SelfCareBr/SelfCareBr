import { ComponentProps } from 'react'

import { twMerge } from 'tailwind-merge'

function SlideSectionRoot(props: ComponentProps<'span'>) {
  return <section {...props} className={twMerge('flex flex-col w-full gap-2', props.className)} />
}

function SlideSectionTitleContainer(props: ComponentProps<'div'>) {
  return (
    <div
      {...props}
      className={twMerge(
        'flex w-full items-center justify-between border-b border-b-stroke px-2 py-6',
        props.className
      )}
    />
  )
}

function SlideSectionTitle(props: ComponentProps<'span'>) {
  return (
    <span className={twMerge('text-2xl font-semibold text-title', props.className)} {...props} />
  )
}

function SlideSectionContent(props: ComponentProps<'div'>) {
  return <div {...props} className={twMerge('ml-2 mt-4', props.className)} />
}

export const SlideSection = Object.assign(SlideSectionRoot, {
  TitleContainer: SlideSectionTitleContainer,
  Title: SlideSectionTitle,
  Content: SlideSectionContent,
})
