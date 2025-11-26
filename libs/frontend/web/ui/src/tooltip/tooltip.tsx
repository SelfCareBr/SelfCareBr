import * as RadixTooltip from '@radix-ui/react-tooltip'

import { TooltipContainer } from './composition/tooltip.container'

export const Tooltip = Object.assign(
  {},
  {
    ...RadixTooltip,
    Container: TooltipContainer,
  }
)
