import { AddressTypes } from './address-type.vo'

export function isAddressTypeValid(addressType: string) {
  if (!isAddressType(addressType)) return false
  return true
}

function isAddressType(addressType: string) {
  return Object.values(AddressTypes).includes(addressType as AddressTypes)
}
