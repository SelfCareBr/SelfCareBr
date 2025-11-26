import { useRef } from 'react'

import { MultiSelectOption } from './composition/multi-select-option'
import { MultiSelectRoot, MultiSelectRootProps } from './composition/multi-select-root'
import { MultiSelectSelectAll } from './composition/multi-select-select-all'
import { MultiSelectContext, MultiSelectContextProps } from './context/multi-select.context'
import { AllOptionsObservable } from './observables/all-options-observable'

export type MultiSelectProps = Omit<MultiSelectContextProps, 'allOptionsObservable'> &
  MultiSelectRootProps

export const MultiSelect = Object.assign(
  ({ value, onChange, children, ...props }: MultiSelectProps) => {
    const allOptionsObservable = useRef(new AllOptionsObservable())

    return (
      <MultiSelectContext.Provider value={{ value, allOptionsObservable, onChange }}>
        <MultiSelectRoot {...props}>{children}</MultiSelectRoot>
      </MultiSelectContext.Provider>
    )
  },
  { Option: MultiSelectOption, SelectAll: MultiSelectSelectAll }
)
