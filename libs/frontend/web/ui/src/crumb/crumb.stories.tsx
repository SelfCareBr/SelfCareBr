import type { Meta, StoryObj } from '@storybook/react'

import { ListIcon } from '../icons/icons'
import { Crumb } from './crumb'

const meta: Meta<typeof Crumb> = {
  title: 'Components/Crumb',
  component: Crumb,
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof Crumb>

export const Default: Story = {
  args: { children: 'Problemas Urgentes', isActive: false },
  parameters: {
    controls: { exclude: ['icon'] },
  },
}

export const Loading: Story = {
  args: {
    children: 'Problemas Urgentes',
    isLoading: true,
  },
  parameters: {
    controls: { exclude: ['icon'] },
  },
}

export const WithIcon: Story = {
  args: {
    children: 'Problemas Urgentes',
    icon: <ListIcon />,
    isActive: false,
  },
  parameters: {
    controls: { exclude: ['icon'] },
  },
}
