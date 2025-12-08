import React, { ComponentProps, Fragment, KeyboardEvent, MouseEvent, ReactNode } from 'react'

import { Dialog, Transition } from '@headlessui/react'
import { twMerge } from 'tailwind-merge'

import { IconButtonComponent } from '../icon-button/icon-button'
import { XCircle } from '../icons/icons'

export type SlideOverProps = {
  children?: React.ReactNode
  isOpen: boolean
  title: string
  onClose: () => void
  afterLeave?: () => void
  afterEnter?: () => void
  beforeEnter?: () => void
  headerLeft?: ReactNode
  onClick?: (e: MouseEvent<HTMLElement>) => void
  onKeyDown?: (e: KeyboardEvent) => void
  className?: string
}

export function SlideOverRoot({
  children,
  isOpen,
  onClose,
  onKeyDown,
  afterEnter,
  afterLeave,
  beforeEnter,
  title,
  headerLeft,
  ...rest
}: SlideOverProps) {
  return (
    <Transition
      show={isOpen}
      as={Fragment}
      afterLeave={afterLeave}
      beforeEnter={beforeEnter}
      afterEnter={afterEnter}
    >
      <Dialog
        as="div"
        static
        className="fixed inset-0 z-50 overflow-hidden"
        open
        onClose={onClose}
        onKeyDown={onKeyDown}
        {...rest}
      >
        <div className="absolute inset-0 z-50 overflow-hidden">
          <Transition.Child
            as={Fragment}
            enter="ease-in-out duration-500"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in-out duration-500"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <Dialog.Overlay className="absolute inset-0 bg-text opacity-60 transition-opacity" />
          </Transition.Child>

          <div className="fixed inset-y-0 right-0 flex max-w-full pl-10">
            <Transition.Child
              as={Fragment}
              enter="transform transition ease-in-out duration-500 sm:duration-700"
              enterFrom="translate-x-full"
              enterTo="translate-x-0"
              leave="transform transition ease-in-out duration-500 sm:duration-700"
              leaveFrom="translate-x-0"
              leaveTo="translate-x-full"
            >
              <div className="flex h-full min-w-[36rem] w-screen max-w-[44rem] flex-col overflow-y-auto bg-white shadow-xl ">
                <div className="flex flex-row items-center gap-4 p-6">
                  {headerLeft && (
                    <IconButtonComponent size="lg" mode="transparent">
                      {headerLeft}
                    </IconButtonComponent>
                  )}

                  <Dialog.Title className="font-serif text-3xl font-bold text-title">
                    {title}
                  </Dialog.Title>

                  <IconButtonComponent size="xlg" mode="transparent" className="ml-auto">
                    <XCircle onClick={onClose} />
                  </IconButtonComponent>
                </div>

                <div className="h-full overflow-auto">{children}</div>
              </div>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition>
  )
}

const Scrollable = ({ className, ...props }: ComponentProps<'div'>) => (
  <div className={twMerge('overflow-y-auto px-6', className)} {...props} />
)

const Footer = ({ className, ...props }: ComponentProps<'div'>) => (
  <div
    className={twMerge('mt-4 flex items-center justify-end gap-4 px-6 pb-6', className)}
    {...props}
  />
)

export const SlideOver = Object.assign(SlideOverRoot, {
  Scrollable,
  Footer,
})
