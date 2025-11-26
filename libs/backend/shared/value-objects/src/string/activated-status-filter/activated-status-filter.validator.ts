import { ActivatedStatusFilterTypes } from './activated-status-filter.vo'

export function isActivatedStatusFilterValid(activatedStatusFilter: string) {
  if (!isActivatedStatusFilter(activatedStatusFilter)) return false
  return true
}

function isActivatedStatusFilter(activatedStatusFilter: string) {
  if (
    Object.values(ActivatedStatusFilterTypes).includes(
      activatedStatusFilter as ActivatedStatusFilterTypes
    )
  ) {
    return true
  }

  return false
}
