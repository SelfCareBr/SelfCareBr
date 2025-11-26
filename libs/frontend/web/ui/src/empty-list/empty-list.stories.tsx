import type { Meta, StoryObj } from '@storybook/react'

import { ButtonComponent } from '../button/button-component'
import { Add } from '../icons/icons'
import { EmptyListComponent } from './empty-list'
const meta: Meta<typeof EmptyListComponent> = {
  title: 'Components/Empty List',
  component: EmptyListComponent,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof EmptyListComponent>

export const Primary: Story = {
  args: {
    element: <ButtonComponent startIcon={<Add />}>Lorem Ipsum Dollor</ButtonComponent>,
    message: 'Comece adicionando a primeira',
    title: 'Ainda não existe Lorem Ipsum Dollor',
  },
}
