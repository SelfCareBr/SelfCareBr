import type { Meta, StoryObj } from '@storybook/react'

import { Alert } from './alert'

const meta: Meta<typeof Alert> = {
  title: 'Components/Alert',
  component: Alert,
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof Alert>

export const Default: Story = {
  args: {
    message: 'Isso é um alerta',
    type: 'success',
  },
  argTypes: {
    type: {
      options: ['success', 'error', 'warning', 'info'],
      control: { type: 'radio' },
    },
  },
}
