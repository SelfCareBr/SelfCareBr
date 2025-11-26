import { ComponentPropsWithoutRef } from 'react'

import { twMerge } from 'tailwind-merge'

import { ArrowLeft, ArrowRight } from '../icons/icons'

export type PaginationProps = ComponentPropsWithoutRef<'div'> & {
  currentPage: number
  currentResults: unknown[] | undefined
  registers?: number
  onPageChange: (page: number) => void
}

export const paginationConfig = { take: 20 } as const

export const FIRST_PAGE_INDEX = 1

const MINIMAL_PAGE_ITEM_COUNT = 7

export function Pagination({
  currentPage,
  registers = 0,
  currentResults,
  className,
  onPageChange,
}: PaginationProps) {
  const isEmpty = !currentResults || currentResults.length === 0

  const totalPages = Math.ceil(registers / paginationConfig.take)

  const handleNextPage = () => {
    if (currentPage !== totalPages) {
      onPageChange(currentPage + 1)
    }
  }

  const handlePreviousPage = () => {
    if (currentPage !== FIRST_PAGE_INDEX) {
      onPageChange(currentPage - 1)
    }
  }

  const handleSetPage = (page: number) => {
    if (onPageChange) {
      if (!isNaN(page)) onPageChange(page)
    }
  }

  const pageItems = generatePageItems(totalPages, currentPage)

  return (
    <div className={twMerge('flex items-center justify-between', className)}>
      {!isEmpty && (
        <div className="flex w-full items-center justify-between border-t border-t-text-light/20">
          <button
            onClick={handlePreviousPage}
            aria-label="Página anterior"
            disabled={currentPage === FIRST_PAGE_INDEX}
            className="flex items-center gap-4 pt-4"
          >
            <ArrowLeft className="size-6 text-dark-gray" />

            <span>Anterior</span>
          </button>

          <div className="flex items-center">
            {pageItems.map((page, index) => (
              <button
                key={index}
                onClick={() => handleSetPage(Number(page))}
                className={`px-6 pt-4 text-light-gray ${
                  currentPage === Number(page) && 'border-t border-primary text-primary'
                }`}
              >
                {page}
              </button>
            ))}
          </div>

          <button
            onClick={handleNextPage}
            aria-label="Próxima página"
            disabled={currentPage === totalPages}
            className="flex items-center gap-4 pt-4"
          >
            <span>Próximo</span>

            <ArrowRight className="size-6 text-dark-gray" />
          </button>
        </div>
      )}
    </div>
  )
}

function generatePageItems(total: number, current: number) {
  const width = MINIMAL_PAGE_ITEM_COUNT

  if (width % 2 === 0) {
    throw new Error(`Deve permitir um número ímpar de itens de página`)
  }
  if (total < width) {
    return [...new Array(total).keys()].map((i) => (i + 1).toString())
  }

  const adjustedCurrent = current - 1
  const left = Math.max(0, Math.min(total - width, adjustedCurrent - Math.floor(width / 2)))
  const items: string[] = new Array(width)

  for (let i = 0; i < width; i += 1) {
    items[i] = (i + left + 1).toString()
  }

  if (parseInt(items[0]) > 1) {
    items[0] = '...'
    items[1] = '...'
  }
  if (parseInt(items[items.length - 1]) < total) {
    items[items.length - 1] = total.toString()
    items[items.length - 2] = '...'
  }

  return items
}

Pagination.firstPage = FIRST_PAGE_INDEX
