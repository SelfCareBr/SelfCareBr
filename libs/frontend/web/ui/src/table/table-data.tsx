import {
  createContext,
  Dispatch,
  MutableRefObject,
  PropsWithChildren,
  SetStateAction,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react'

type TableDataContextProps = {
  initialValue: string
  value: string
  setValue: Dispatch<SetStateAction<string>>
  dataInputRef: MutableRefObject<HTMLInputElement | null>
}

const TableDataContext = createContext({} as TableDataContextProps)

type TableDataProps = PropsWithChildren<{
  initialValue?: string
}>

export function TableDataProvider({ initialValue, children }: TableDataProps) {
  const resolvedInitialValue = initialValue ?? ''

  const [value, setValue] = useState(resolvedInitialValue)

  const dataInputRef = useRef<HTMLInputElement | null>(null)

  useEffect(() => {
    setValue(resolvedInitialValue)
  }, [resolvedInitialValue])

  return (
    <TableDataContext.Provider
      value={{
        initialValue: resolvedInitialValue,
        value,
        setValue,
        dataInputRef,
      }}
    >
      {children}
    </TableDataContext.Provider>
  )
}

export const useData = () => useContext(TableDataContext)
