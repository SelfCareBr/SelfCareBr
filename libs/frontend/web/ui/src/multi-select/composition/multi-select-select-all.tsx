import { ChangeEvent, useCallback, useEffect, useRef, useState } from 'react'

import { Checkbox, CheckboxProps } from '../../checkbox/checkbox'
import { useMultiSelect } from '../context/multi-select.context'
import { AllOptionsObservable } from '../observables/all-options-observable'

type MultiSelectSelectAllProps = Omit<CheckboxProps, 'checked' | 'onChange'>

export function MultiSelectSelectAll(props: MultiSelectSelectAllProps) {
  const allOptionsObservableSubscription = useRef<
    Parameters<AllOptionsObservable['subscribe']>[number] | null
  >(null)

  const { value, allOptionsObservable, onChange } = useMultiSelect()

  const [isChecked, setIsChecked] = useState(false)

  const handleChange = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => {
      if (e.target.checked) {
        onChange(allOptionsObservable.current.getValue())
      } else {
        onChange([])
      }
    },
    [allOptionsObservable, onChange]
  )

  const keepIsCheckedUpdated = useCallback(() => {
    const isAllOptionsSelected = getIsAllOptionsSelected({
      allOptions: allOptionsObservable.current.getValue(),
      currentValue: value,
    })
    if (isAllOptionsSelected !== isChecked) setIsChecked(isAllOptionsSelected)
  }, [allOptionsObservable, isChecked, value])

  const resolveIsCheckedStateOnMount = useCallback(() => {
    allOptionsObservableSubscription.current = (allOptions: string[]) => {
      const isAllOptionsSelected = getIsAllOptionsSelected({ allOptions, currentValue: value })

      if (isAllOptionsSelected !== isChecked) setIsChecked(isAllOptionsSelected)
    }
    allOptionsObservable.current.subscribe(allOptionsObservableSubscription.current)
  }, [allOptionsObservable, isChecked, value])

  const cleanup = useCallback(() => {
    const allOptionsObservableSubscriptionValue = allOptionsObservableSubscription.current
    const allOptionsObservableValue = allOptionsObservable.current
    return () => {
      if (allOptionsObservableSubscriptionValue !== null)
        allOptionsObservableValue.unsubscribe(allOptionsObservableSubscriptionValue)
    }
  }, [allOptionsObservable])

  useEffect(() => {
    keepIsCheckedUpdated()
    resolveIsCheckedStateOnMount()
  }, [keepIsCheckedUpdated, resolveIsCheckedStateOnMount])

  useEffect(cleanup, [cleanup])

  return <Checkbox {...props} checked={isChecked} onChange={handleChange} />
}

const getIsAllOptionsSelected = ({
  allOptions,
  currentValue,
}: {
  allOptions: string[]
  currentValue: string[]
}) =>
  currentValue.length !== 0 &&
  allOptions.length === currentValue.length &&
  allOptions.every((option) => currentValue.includes(option))
