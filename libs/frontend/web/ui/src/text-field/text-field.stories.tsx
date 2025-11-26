import type { Meta, StoryObj } from '@storybook/react'

import { Eye, Lock, Person } from '../icons/icons'
import { withCustomContainer } from '../utils/with-custom-container'
import { TextField } from './text-field'

const meta: Meta<typeof TextField> = {
  component: TextField,
  title: 'Components/TextField',
  tags: ['autodocs'],
}
export default meta
type Story = StoryObj<typeof TextField>

export const Default: Story = {
  render: () => (
    <TextField>
      <TextField.Label>CPF</TextField.Label>

      <TextField.Container>
        <Person />

        <TextField.Input placeholder="Digite o CPF" />
      </TextField.Container>
    </TextField>
  ),
  decorators: [withCustomContainer('w-[356px]')],
}

export const WithError: Story = {
  render: () => (
    <TextField isRequired error="Campo obrigatório">
      <TextField.Label>Senha</TextField.Label>

      <TextField.Container>
        <Lock />

        <TextField.Input placeholder="person@email.com" />

        <Eye />
      </TextField.Container>

      <TextField.Error />
    </TextField>
  ),
  decorators: [withCustomContainer('w-[356px]')],
}
