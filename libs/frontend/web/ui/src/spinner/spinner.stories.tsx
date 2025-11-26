import type { Meta, StoryObj } from '@storybook/react'

import { Spinner } from './spinner'

const meta: Meta<typeof Spinner> = {
  component: Spinner,
  title: 'Components/Spinner',
  tags: ['autodocs'],
}
export default meta
type Story = StoryObj<typeof Spinner>

export const Primary: Story = {
  args: {
    size: 'sm',
    color: 'primary',
  },
  argTypes: {
    size: {
      options: ['sm', 'md', 'lg', 'xl'],
      control: { type: 'radio' },
    },
    color: {
      options: ['onPrimary', 'primary'],
      control: { type: 'radio' },
    },
  },
}
