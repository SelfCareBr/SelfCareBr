import type { Meta, StoryObj } from '@storybook/react'

import { Pagination } from './pagination'

const meta: Meta<typeof Pagination> = {
  component: Pagination,
  title: 'Components/Pagination',
  tags: ['autodocs'],
}
export default meta
type Story = StoryObj<typeof Pagination>

export const Primary: Story = {
  args: {
    currentPage: 1,
    currentResults: Array.from({ length: 20 }),
    registers: 200,
    onPageChange: () => {},
  },
}
