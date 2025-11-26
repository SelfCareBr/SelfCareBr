import type { Meta, StoryObj } from '@storybook/react'

import { SwitchComponent } from './switch-component'

const meta: Meta<typeof SwitchComponent> = {
  title: 'Components/Switch Component',
  component: SwitchComponent,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof SwitchComponent>

export const Primary: Story = {
  args: {
    id: '1',
    disabled: false,
  },
}
