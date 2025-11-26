import type { Meta, StoryObj } from '@storybook/react'

import { Add } from '../icons/icons'
import { IconButtonComponent } from './icon-button'

const meta: Meta<typeof IconButtonComponent> = {
  title: 'Components/Icon Button',
  component: IconButtonComponent,
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof IconButtonComponent>

export const Default: Story = {
  args: {
    children: <Add />,
  },
  argTypes: {
    mode: {
      defaultValue: 'contained',
      options: ['contained', 'outlined', 'dashed', 'transparent'],
      control: { type: 'radio' },
    },
    children: {
      table: {
        disable: true,
      },
    },
    onClick: {
      table: {
        disable: true,
      },
    },
  },
}
