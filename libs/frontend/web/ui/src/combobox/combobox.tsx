import React, { ComponentProps, Fragment, ReactNode, SVGProps, useRef } from 'react'

import { Combobox as HeadlessCombobox, Transition, TransitionRootProps } from '@headlessui/react'
import { twMerge } from 'tailwind-merge'

import { ChevronDown } from '../icons/icons'
import { ListComponent, ListComponentProps } from '../list-component/list.component'
import { Spinner } from '../spinner/spinner'

type ComboboxRootInheritedProps<T> = Omit<ComponentProps<typeof HeadlessCombobox<T>>, 'multiple'>

type ComboboxRootOwnProps = {
  children: ReactNode
  className?: string
  multiple?: boolean
}

type ComboboxRootProps<T> = ComboboxRootOwnProps & ComboboxRootInheritedProps<T>

function ComboboxRoot<T>({
  multiple = false,
  children,
  className,
  ...props
}: ComboboxRootProps<T>) {
  // Tem algum erro na tipagem da lib, por isso foi necessário passar esse "as false"
  const resolvedMultiple = multiple as false

  return (
    <div className={twMerge('relative', className)}>
      <HeadlessCombobox {...props} multiple={resolvedMultiple}>
        {children}
      </HeadlessCombobox>
    </div>
  )
}

function Input<T>(props: ComponentProps<typeof HeadlessCombobox.Input<T>>) {
  return (
    <HeadlessCombobox.Input
      {...props}
      className={twMerge(
        'w-full outline-none bg-transparent',
        props.className as string | undefined
      )}
    />
  )
}

type ComboboxOptionsInheritedProps<T extends object> = Pick<
  TransitionRootProps<'div'>,
  'afterLeave'
> &
  Omit<ListComponentProps<T>, 'ListEmptyComponent' | 'ListLoadingComponent'>

type ComboboxOptionsOwnProps = {
  emptyMessage?: string
}

type ComboboxOptionsProps<T extends object> = ComboboxOptionsOwnProps &
  ComboboxOptionsInheritedProps<T>

function ComboboxOptions<T extends object>({
  afterLeave,
  className,
  emptyMessage = 'Nenhum item encontrado',
  ...props
}: ComboboxOptionsProps<T>) {
  const localRef = useRef<HTMLDivElement | null>(null)

  const afterEnter = () => {
    localRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'end' })
  }

  return (
    <Transition
      as={Fragment}
      leave="transition ease-in duration-150"
      leaveFrom="opacity-100"
      leaveTo="opacity-0"
      afterLeave={afterLeave}
      afterEnter={afterEnter}
      ref={localRef}
    >
      <HeadlessCombobox.Options className={twMerge('absolute mt-2 w-full pb-2 z-10', className)}>
        <div className="max-h-60 overflow-auto rounded-md bg-white py-1 shadow-lg ring-1 ring-black/5 focus:outline-none">
          <ListComponent<T>
            {...props}
            ListEmptyComponent={() => <span className="block py-2 text-sm">{emptyMessage}</span>}
            ListLoadingComponent={() => (
              <div className="py-2">
                <Spinner size="sm" />
              </div>
            )}
          />
        </div>
      </HeadlessCombobox.Options>
    </Transition>
  )
}

const Option = (props: ComponentProps<typeof HeadlessCombobox.Option>) => {
  return (
    <HeadlessCombobox.Option
      as="div"
      {...props}
      className={twMerge(
        'flex gap-4 items-center px-4 py-2 text-start hover:bg-primary hover:text-white active:bg-primary active:text-white',
        'group/combobox-option',
        props.className
      )}
    />
  )
}

type ButtonProps<T extends React.ElementType> = {
  as?: T
} & Omit<ComponentProps<T>, 'as'>

export function Button<T extends React.ElementType = typeof HeadlessCombobox.Button>(
  props: ButtonProps<T>
) {
  return (
    <HeadlessCombobox.Button
      {...(props as ComponentProps<T>)}
      className={twMerge('group/combobox-button', props.className)}
    />
  )
}

const SelectIndicator = (props: ComponentProps<'span'>) => {
  return (
    <span
      {...props}
      className={twMerge(
        'invisible group-aria-[selected="true"]/combobox-option:visible',
        props.className
      )}
    />
  )
}

const Chevron = (props: SVGProps<SVGSVGElement>) => {
  return (
    <ChevronDown
      {...props}
      className={twMerge(
        'size-6 text-primary transition-transform ease-in-out duration-150 cursor-pointer',
        'group-data-[headlessui-state=open]/combobox-button:rotate-180',
        props.className
      )}
    />
  )
}

export const Combobox = Object.assign(ComboboxRoot, {
  Input,
  Button,
  Chevron,
  Options: ComboboxOptions,
  Option,
  SelectIndicator,
})
