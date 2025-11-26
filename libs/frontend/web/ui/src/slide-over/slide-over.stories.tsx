import type { Meta, StoryObj } from '@storybook/react'

import { SlideOver } from './slide-over'

const meta: Meta<typeof SlideOver> = {
  component: SlideOver,
  title: 'Components/ SlideOver',
  tags: ['autodocs'],
}
export default meta
type Story = StoryObj<typeof SlideOver>

export const Primary: Story = {
  args: {
    isOpen: true,
    title: 'Filtros',
    onClose: () => false,
  },
}
