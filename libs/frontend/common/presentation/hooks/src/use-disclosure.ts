import { useCallback, useState } from 'react'

export type UseDisclosureProps = {
  isOpen: boolean
}

type UseDisclosureStateProps<T> = UseDisclosureProps & T

export function useDisclosure<T extends object>(
  { isOpen: shouldStartOpen }: UseDisclosureProps = {} as UseDisclosureProps
) {
  const [disclosureProps, setProps] = useState<UseDisclosureStateProps<T>>(
    () =>
      ({
        isOpen: shouldStartOpen ?? false,
      }) as UseDisclosureStateProps<T>
  )

  const open = useCallback((props: T = {} as T) => {
    setProps(() => ({ isOpen: true, ...props }))
  }, [])

  const close = useCallback(() => {
    setProps((prev) => ({ ...prev, isOpen: false }))
  }, [])

  const toggle = useCallback(() => {
    setProps((prev) => ({ ...prev, isOpen: !prev.isOpen }))
  }, [])

  const { isOpen, ...props } = disclosureProps

  return {
    isOpen,
    props,
    open,
    close,
    toggle,
  }
}
