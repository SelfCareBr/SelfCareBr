import { Menu } from '@headlessui/react'

import { DropdownItem } from './composition/dropdown-item'
import { DropdownItems } from './composition/dropdown-items'
import { DropDownRootProps, DropdownRoot } from './composition/dropdown-root'

const Dropdown = (props: DropDownRootProps) => <DropdownRoot {...props} />

Dropdown.Button = Menu.Button
Dropdown.Items = DropdownItems
Dropdown.Item = DropdownItem

export { Dropdown }
