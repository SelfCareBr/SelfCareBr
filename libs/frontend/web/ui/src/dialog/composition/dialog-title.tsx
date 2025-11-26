import { PropsWithRequiredChildren } from '@frontend/common/types'
import { Dialog } from '@headlessui/react'

export function DialogTitle({ children }: PropsWithRequiredChildren) {
  return (
    <Dialog.Title as="h6" className="text-2xl font-semibold text-title">
      {children}
    </Dialog.Title>
  )
}
