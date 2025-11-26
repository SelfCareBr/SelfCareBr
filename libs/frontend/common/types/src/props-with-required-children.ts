import { ReactNode } from 'react'

export type PropsWithRequiredChildren<T = unknown> = T & {
  children: ReactNode
}
