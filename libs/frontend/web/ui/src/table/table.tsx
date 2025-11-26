import React, {
  ComponentProps,
  ComponentPropsWithoutRef,
  ComponentPropsWithRef,
  MouseEvent,
} from 'react'

import { WithSlotComponent } from '@frontend/common/types'
import { Slot } from '@radix-ui/react-slot'
import { Link } from 'react-router-dom'
import { twMerge } from 'tailwind-merge'

import { TableDataProvider, useData } from './table-data'
import { getEditableDataStyles, getRowSelectionStyles, getStyles } from './table-styles'
import { TableDataTextInput } from './table-text-input'

function TableContainer({ className, ...props }: ComponentPropsWithoutRef<'table'>) {
  return <table {...props} className={twMerge(getStyles().container(), className)} />
}

function TableHead({ className, ...props }: ComponentPropsWithoutRef<'thead'>) {
  return <thead {...props} className={twMerge(getStyles().head(), className)} />
}

function TableHeadRow({ className, ...props }: ComponentPropsWithoutRef<'tr'>) {
  return <tr {...props} className={twMerge(className)} />
}

function TableTh({ className, ...props }: ComponentPropsWithoutRef<'th'>) {
  return <th {...props} className={twMerge(getStyles().th(), className)} />
}

export type ThContentProps = ComponentProps<'div'> & {
  isSorted?: false | 'asc' | 'desc'
}

function ThContainer({ className, isSorted, ...props }: ThContentProps) {
  return (
    <div
      className={twMerge('group/th-container flex justify-center', className)}
      data-sorting={isSorted}
      {...props}
    />
  )
}

function TableSortIndicator({ className, ...props }: ComponentPropsWithoutRef<'span'>) {
  return <span className={twMerge(getStyles().sortIndicator(), className)} {...props} />
}

function TableBody({ className, ...props }: ComponentPropsWithoutRef<'tbody'>) {
  return <tbody {...props} className={twMerge(className)} />
}

function TableBodyRowWithoutRef(
  { className, ...props }: ComponentPropsWithRef<'tr'>,
  ref: React.Ref<HTMLTableRowElement>
) {
  return <tr ref={ref} {...props} className={twMerge(getStyles().row(), className)} />
}

const TableBodyRow = React.forwardRef(TableBodyRowWithoutRef)

function TableData({ className, onClick, ...props }: ComponentPropsWithoutRef<'td'>) {
  const { dataInputRef } = useData()
  function handleClick(e: MouseEvent<HTMLTableDataCellElement>) {
    onClick?.(e)
    dataInputRef.current?.focus()
  }
  return <td {...props} onClick={handleClick} className={twMerge(getStyles().data(), className)} />
}

function TableDataContent({ className, ...props }: ComponentPropsWithoutRef<'div'>) {
  return <div {...props} className={twMerge(getStyles().dContent(), className)} />
}

function TableDataText({ className, ...props }: ComponentPropsWithoutRef<'span'>) {
  return <span {...props} className={twMerge(getStyles().dText(), className)} />
}

type TableDataLinkProps = WithSlotComponent & ComponentPropsWithoutRef<typeof Link>

function TableDataLink({ asChild, to, className, ...props }: TableDataLinkProps) {
  const Component = asChild ? Slot : Link
  return <Component to={to} {...props} className={twMerge(getStyles().dLink(), className)} />
}

export const Table = Object.assign(TableContainer, {
  Head: TableHead,
  HRow: TableHeadRow,
  Th: TableTh,
  ThContainer,
  Body: TableBody,
  BRow: TableBodyRow,
  DataProvider: TableDataProvider,
  Data: TableData,
  DContent: TableDataContent,
  DText: TableDataText,
  DTextInput: TableDataTextInput,
  DLink: TableDataLink,
  SortIndicator: TableSortIndicator,
  useData,
  getStyles,
  getEditableDataStyles,
  getRowSelectionStyles,
})
