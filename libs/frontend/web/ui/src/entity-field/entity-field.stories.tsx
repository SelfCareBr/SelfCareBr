import type { Meta, StoryObj } from '@storybook/react'

import { EntityField } from './entity-field'

const meta: Meta<typeof EntityField> = {
  component: EntityField,
  title: 'Components/Entity Field',
  tags: ['autodocs'],
}
export default meta
type Story = StoryObj<typeof EntityField>

export const Heading: Story = {
  args: {
    label: 'Nome do Usuário',
    children: 'Lorem Ipsum dot dolor',
  },
}
