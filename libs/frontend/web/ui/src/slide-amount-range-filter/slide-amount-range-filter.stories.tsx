import { useState } from 'react'

import { ValueRange } from '@frontend/common/types'
import type { Meta, StoryObj } from '@storybook/react'

import { withCustomContainer } from '../utils/with-custom-container'
import { SlideAmountRangeFilter } from './slide-amount-range-filter'

const meta: Meta<typeof SlideAmountRangeFilter> = {
  component: SlideAmountRangeFilter,
  title: 'Components/SlideAmountRangeFilter',
  tags: ['autodocs'],
}
export default meta
type Story = StoryObj<typeof SlideAmountRangeFilter>

export const Default: Story = {
  render: () => {
    const [value, setValue] = useState<ValueRange<number>>({ from: 0 })

    return <SlideAmountRangeFilter value={value} onChange={setValue} />
  },
  decorators: [withCustomContainer('w-[32rem]')],
}
