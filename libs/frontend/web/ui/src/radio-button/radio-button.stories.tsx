import type { Meta, StoryObj } from '@storybook/react'

import { RadioButton } from './radio-button'

const meta: Meta<typeof RadioButton> = {
  component: RadioButton,
  title: 'Components/RadioButton',
  tags: ['autodocs'],
}
export default meta
type Story = StoryObj<typeof RadioButton>

export const Primary: Story = {
  args: {},
}
