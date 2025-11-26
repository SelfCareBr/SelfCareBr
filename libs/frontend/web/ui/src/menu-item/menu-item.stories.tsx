import type { Meta, StoryObj } from '@storybook/react'

import { Person } from '../icons/icons'
import { withCustomContainer } from '../utils/with-custom-container'
import { MenuItem } from './menu-item'

const meta: Meta<typeof MenuItem> = {
  component: MenuItem,
  title: 'Components/MenuItem',
  tags: ['autodocs'],
}
export default meta
type Story = StoryObj<typeof MenuItem>

export const Default: Story = {
  args: {
    icon: <Person size="24px" />,
    title: 'Title',
    onClick: () => {},
  },
  decorators: [withCustomContainer('w-[628px]')],
}
