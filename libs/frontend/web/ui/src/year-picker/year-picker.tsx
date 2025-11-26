import React, {
  ComponentProps,
  createContext,
  SetStateAction,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react'

import { useDisclosure } from '@frontend/common/presentation/hooks'
import * as Popover from '@radix-ui/react-popover'
import { twMerge } from 'tailwind-merge'

const years = Array.from({ length: 101 }, (_, i) => new Date().getFullYear() - 100 + i)

type YearPickerInstance = ReturnType<typeof useDisclosure> & {
  selectedYear: number
  canIncrement: boolean
  canDecrement: boolean
  setSelectedYear: React.Dispatch<SetStateAction<number>>
  incrementYear: () => void
  decrementYear: () => void
}

type YearPickerContextProps = {
  yearPickerInstance: YearPickerInstance
}

const YearPickerContext = createContext({} as YearPickerContextProps)

type UseInstanceInput = {
  initialYear?: number
  defaultOpen?: boolean
}

const useInstance = ({ initialYear, defaultOpen }: UseInstanceInput = {}) => {
  const finalInitialYear = initialYear ?? new Date().getFullYear()
  const [selectedYear, setSelectedYear] = useState(finalInitialYear)

  const disclosure = useDisclosure({ isOpen: defaultOpen ?? false })

  const lastYear = years.at(-1)
  const canIncrement = selectedYear !== lastYear
  const firstYear = years.at(0)
  const canDecrement = selectedYear !== firstYear

  const incrementYear = () => {
    setSelectedYear((year) => (year += 1))
  }

  const decrementYear = () => {
    setSelectedYear((year) => (year -= 1))
  }

  const yearPickerInstance = {
    selectedYear,
    canIncrement,
    canDecrement,
    setSelectedYear,
    incrementYear,
    decrementYear,
    ...disclosure,
  }

  return { yearPickerInstance }
}
type YearPickerProps = Partial<YearPickerContextProps> &
  ComponentProps<typeof Popover.Root> &
  UseInstanceInput

const YearPickerRoot = ({ yearPickerInstance, initialYear, ...props }: YearPickerProps) => {
  const { yearPickerInstance: internalYearPickerInstance } = useInstance({ initialYear })

  const finalYearPickerInstance = yearPickerInstance ?? internalYearPickerInstance

  return (
    <YearPickerContext.Provider value={{ yearPickerInstance: finalYearPickerInstance }}>
      <Popover.Root
        open={finalYearPickerInstance?.isOpen}
        onOpenChange={finalYearPickerInstance?.toggle}
        {...props}
      />
    </YearPickerContext.Provider>
  )
}

const YearPickerYears = (props: ComponentProps<typeof Popover.Content>) => {
  return (
    <Popover.Content
      align="center"
      sideOffset={5}
      {...props}
      className={twMerge(
        'animate-fade-in rounded-md border border-stroke bg-shape py-2 shadow-lg focus:outline-primary/10',
        props.className
      )}
    >
      <div className="minimal-scroll-bar grid max-h-36 grid-cols-3 gap-2 overflow-y-auto px-2">
        {years.map((year) => (
          <YearButton key={year} year={year} />
        ))}
      </div>
    </Popover.Content>
  )
}

type YearButtonProps = {
  year: number
}

const YearButton = ({ year }: YearButtonProps) => {
  const ref = useRef<HTMLDivElement>(null)

  const { yearPickerInstance } = useContext(YearPickerContext)

  const selectYear = (year: number) => {
    yearPickerInstance.setSelectedYear(year)
    yearPickerInstance.close()
  }

  useEffect(() => {
    if (year === yearPickerInstance.selectedYear) {
      ref.current?.scrollIntoView({ block: 'center' })
    }
  }, [year, yearPickerInstance.selectedYear])

  return (
    <div
      ref={ref}
      className={`hover:default-list-item-hover cursor-pointer rounded-md p-2 text-center
${year === yearPickerInstance.selectedYear ? 'font-medium text-primary' : ''}`}
      onClick={() => selectYear(year)}
    >
      {year}
    </div>
  )
}

export const YearPicker = Object.assign(YearPickerRoot, {
  Trigger: Popover.Trigger,
  Portal: Popover.Portal,
  Years: YearPickerYears,
  useInstance,
})
