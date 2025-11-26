import type { Meta, StoryObj } from '@storybook/react'

import { Thumbs, Trash } from '../icons/icons'
import { BadgeComponent } from './badge'

const meta: Meta<typeof BadgeComponent> = {
  title: 'Components/Badge Component',
  component: BadgeComponent,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof BadgeComponent>

export const Primary: Story = {
  args: {
    children: (
      <>
        <Thumbs className="size-5" />

        <span>Aprovado</span>
      </>
    ),
  },
}

export const Outline: Story = {
  args: {
    className: 'bg-transparent border border-warning',
    children: (
      <>
        <Trash className="size-5 text-main" />

        <span className="text-warning">Cancelado</span>
      </>
    ),
  },
}
