import { PropsWithRequiredChildren } from '@frontend/common/types'

export function DialogMessage({ children }: PropsWithRequiredChildren) {
  return (
    <div className="mt-2">
      <p className="text-base text-text-light">{children}</p>
    </div>
  )
}
