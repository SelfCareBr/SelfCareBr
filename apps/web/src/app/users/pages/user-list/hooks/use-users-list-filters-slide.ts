import { useSearchParams } from 'react-router-dom'

export function useCitiesFilterSlide() {
  const [searchParams, setSearchParams] = useSearchParams()

  const citiesFiltersSlide = {
    isOpen: searchParams.get('slide') === 'filtros',
    open: () =>
      setSearchParams((params) => {
        params.set('slide', 'filtros')
        return params
      }),
    close: () =>
      setSearchParams((params) => {
        params.delete('slide')
        return params
      }),
  }

  return { citiesFiltersSlide }
}
