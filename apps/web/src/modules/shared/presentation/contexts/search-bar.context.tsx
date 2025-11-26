import { createContext, useState, useContext, PropsWithChildren, useEffect } from 'react'

import { useDebouncedValue } from '@frontend/common/presentation/hooks'
import { useLocation } from 'react-router-dom'

type SearchContextProps = {
  search: string
  setSearch: (value: string) => void
  clear: () => void
}

export const SearchBarContext = createContext({} as SearchContextProps)

export const useSearchBar = () => {
  const context = useContext(SearchBarContext)

  return context
}

export const useDebouncedSearch = (milliseconds = 500) => {
  const { search } = useSearchBar()

  const debouncedSearch = useDebouncedValue(search, milliseconds)

  return { debouncedSearch }
}

export const SearchBarProvider = ({ children }: PropsWithChildren) => {
  const [search, setSearch] = useState('')

  const clear = () => {
    setSearch('')
  }

  const location = useLocation()

  useEffect(() => {
    clear()
  }, [location])

  return (
    <SearchBarContext.Provider value={{ search, setSearch, clear }}>
      {children}
    </SearchBarContext.Provider>
  )
}
