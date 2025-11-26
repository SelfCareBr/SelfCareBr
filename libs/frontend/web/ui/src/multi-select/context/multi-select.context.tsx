import { createContext, useContext } from 'react'

import { AllOptionsObservable } from '../observables/all-options-observable'

export type MultiSelectContextProps = {
  value: string[]
  allOptionsObservable: React.MutableRefObject<AllOptionsObservable>
  onChange: (value: string[]) => void
}

export const MultiSelectContext = createContext({} as MultiSelectContextProps)

export const useMultiSelect = () => useContext(MultiSelectContext)
