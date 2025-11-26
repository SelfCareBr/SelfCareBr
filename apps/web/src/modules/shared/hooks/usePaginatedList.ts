import { useMemo, useState } from 'react'
export function usePaginatedList<T>(
  fetcher: (p: { page: number; perPage: number }) => Promise<{ data: T[]; total: number }>,
  perPage = 10
) {
  const [page, setPage] = useState(1),
    [total, setTotal] = useState(0),
    [data, setData] = useState<T[]>([])
  const pages = useMemo(() => Math.ceil(total / perPage) || 1, [total, perPage])
  async function reload() {
    const res = await fetcher({ page, perPage })
    setData(res.data)
    setTotal(res.total)
  }
  return { page, setPage, perPage, data, total, pages, reload }
}
