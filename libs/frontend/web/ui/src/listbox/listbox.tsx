import {
  ComponentProps,
  createContext,
  forwardRef,
  Fragment,
  ReactNode,
  useContext,
  useRef,
} from 'react'

import { WithSlotComponent } from '@frontend/common/types'
import { assignLocalAndForwardedRefs } from '@frontend/common/utils'
import { Listbox as HeadlessListbox, Transition } from '@headlessui/react'
import { Slot } from '@radix-ui/react-slot'
import { twMerge } from 'tailwind-merge'

import { ChevronDown } from '../icons/icons'

type ListboxContextProps = {
  value: unknown | undefined
  isOpen: boolean
}

const ListboxContext = createContext({} as ListboxContextProps)

export const ListboxRoot = ({ children, ...props }: ComponentProps<typeof HeadlessListbox>) => {
  return (
    <HeadlessListbox {...props}>
      {({ open, value }) => (
        <ListboxContext.Provider value={{ value, isOpen: open }}>
          <div className="relative">{children as ReactNode}</div>
        </ListboxContext.Provider>
      )}
    </HeadlessListbox>
  )
}

export const ListboxOptions = forwardRef<HTMLUListElement, ComponentProps<'ul'>>(
  ({ children, ...props }, ref) => {
    const localRef = useRef<HTMLUListElement | null>(null)

    const afterEnter = () =>
      localRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
        inline: 'end',
      })

    return (
      <Transition
        as={Fragment}
        leave="transition ease-in duration-100"
        leaveFrom="opacity-100"
        leaveTo="opacity-0"
        afterEnter={afterEnter}
      >
        <HeadlessListbox.Options
          className="absolute z-10 mt-1 w-full  pb-2"
          ref={assignLocalAndForwardedRefs(localRef, ref)}
          {...props}
        >
          <div className="max-h-60 overflow-auto rounded-md bg-shape shadow-lg">
            {children as ReactNode}
          </div>
        </HeadlessListbox.Options>
      </Transition>
    )
  }
)

export const ListboxOption = (props: ComponentProps<typeof HeadlessListbox.Option>) => {
  return (
    <HeadlessListbox.Option
      className="flex w-full select-none items-center gap-4 px-4 py-2 text-start hover:bg-primary hover:text-white active:bg-primary active:text-white"
      {...props}
    />
  )
}

type ListboxValueOrPlaceholderInheritedProps = ComponentProps<'span'> & WithSlotComponent

type ListboxValueOrPlaceholderOwnProps = {
  placeholder: string
  format?: (value: unknown) => string
}

type ListboxValueOrPlaceholderProps = ListboxValueOrPlaceholderOwnProps &
  ListboxValueOrPlaceholderInheritedProps

export const ListboxValueOrPlaceholder = ({
  placeholder,
  format,
  asChild,
  ...props
}: ListboxValueOrPlaceholderProps) => {
  const { value } = useContext(ListboxContext)

  const Component = asChild ? Slot : 'span'

  const getResolvedValue = () => {
    if (!value) return placeholder
    if (format) return format(value)
    return value as string
  }

  return (
    <Component
      {...props}
      className={twMerge('text-text-light/75', (value as string) && 'text-text', props.className)}
    >
      {getResolvedValue()}
    </Component>
  )
}

const Chevron = () => {
  const { isOpen } = useContext(ListboxContext)
  return (
    <ChevronDown
      className={twMerge(
        'size-6 text-primary transition-transform ease-in-out duration-150',
        isOpen && 'rotate-180'
      )}
    />
  )
}

export const Listbox = Object.assign(ListboxRoot, {
  Button: HeadlessListbox.Button,
  Options: ListboxOptions,
  Option: ListboxOption,
  ValueOrPlaceholder: ListboxValueOrPlaceholder,
  Chevron,
})
