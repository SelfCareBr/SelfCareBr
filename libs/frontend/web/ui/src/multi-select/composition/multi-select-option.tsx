import { ChangeEvent, useCallback, useEffect } from 'react'

import { Checkbox, CheckboxProps } from '../../checkbox/checkbox'
import { useMultiSelect } from '../context/multi-select.context'

type MultiSelectOptionInheritedProps = Omit<CheckboxProps, 'checked' | 'onChange'>

type MultiSelectOptionOwnProps = {
  option: string
}

export type MultiSelectOptionProps = MultiSelectOptionOwnProps & MultiSelectOptionInheritedProps

export function MultiSelectOption({ option, ...rest }: MultiSelectOptionProps) {
  const { value, allOptionsObservable, onChange } = useMultiSelect()

  const handleChange = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => {
      if (e.target.checked) {
        onChange([...value, option])
      } else {
        onChange(value.filter((valueOption) => option !== valueOption))
      }
    },
    [onChange, option, value]
  )

  useEffect(() => {
    allOptionsObservable.current.notify(option)
  }, [allOptionsObservable, option])

  return <Checkbox {...rest} checked={value?.includes(option)} onChange={handleChange} />
}
