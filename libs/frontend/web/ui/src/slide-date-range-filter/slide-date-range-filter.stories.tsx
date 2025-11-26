import { useState } from 'react'

import { ValueRange } from '@frontend/common/types'
import type { Meta, StoryObj } from '@storybook/react'

import { withCustomContainer } from '../utils/with-custom-container'
import { SlideDateRangeFilter } from './slide-date-range-filter'

const meta: Meta<typeof SlideDateRangeFilter> = {
  component: SlideDateRangeFilter,
  title: 'Components/SlideDateRangeFilter',
  tags: ['autodocs'],
}
export default meta
type Story = StoryObj<typeof SlideDateRangeFilter>

export const Default: Story = {
  render: () => {
    const [selected, setSelected] = useState<ValueRange<Date> | undefined>()

    return <SlideDateRangeFilter selected={selected} onSelect={setSelected} />
  },
  decorators: [withCustomContainer('w-[32rem]')],
}
