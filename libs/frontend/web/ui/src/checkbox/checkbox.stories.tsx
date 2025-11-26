import type { Meta, StoryObj } from '@storybook/react'

import { Checkbox } from './checkbox'

const meta: Meta<typeof Checkbox> = {
  component: Checkbox,
  title: 'Components/CheckBox',
  tags: ['autodocs'],
}
export default meta
type Story = StoryObj<typeof Checkbox>

export const Primary: Story = {
  args: {
    mode: 'blocked',
  },
}
