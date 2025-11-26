import { useCallback } from 'react'

import { useSearchParams } from 'react-router-dom'

export function useCitiesCurrentPage() {
  const [searchParams, setSearchParams] = useSearchParams({ pagina: '1' })

  const currentPage = Number(searchParams.get('pagina'))

  const setCurrentPage = useCallback(
    (page: number) => {
      setSearchParams(
        (params) => {
          params.set('pagina', page.toString())
          return params
        },
        { replace: true }
      )
    },
    [setSearchParams]
  )

  return { currentPage, setCurrentPage }
}
