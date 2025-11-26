import type { Meta, StoryObj } from '@storybook/react'

import { Add, Download } from '../icons/icons'
import { ButtonComponent } from './button-component'

const meta: Meta<typeof ButtonComponent> = {
  title: 'Components/Button',
  component: ButtonComponent,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof ButtonComponent>

const baseArgTypes = {
  color: {
    options: ['primary', 'destructive', 'dark-gray'],
    control: { type: 'radio' },
  },
  startIcon: {
    table: {
      disable: true,
    },
  },
  endIcon: {
    table: {
      disable: true,
    },
  },
  children: {
    table: {
      disable: true,
    },
  },
  mode: {
    options: ['contained', 'soft', 'outlined', 'transparent'],
  },
} satisfies Story['argTypes']

export const Primary: Story = {
  args: {
    isDisabled: false,
    children: 'Button',
    startIcon: <Add />,
    isLoading: false,
    fullWidth: false,
  },
  argTypes: {
    asChild: {
      table: {
        disabled: true,
      },
    },
    ...baseArgTypes,
  },
}

export const AsLink: Story = {
  args: {
    isDisabled: false,
    children: <a href="/?path=/story/components-button--as-link">Abrir Anexo</a>,
    startIcon: <Download />,
    asChild: true,
    isLoading: false,
    fullWidth: false,
  },
  argTypes: {
    asChild: {
      table: {
        disabled: true,
      },
    },
    ...baseArgTypes,
  },
}
