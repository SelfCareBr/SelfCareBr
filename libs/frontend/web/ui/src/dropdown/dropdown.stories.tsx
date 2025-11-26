import type { Meta, StoryObj } from '@storybook/react'
import { within, userEvent } from '@storybook/testing-library'

import { ButtonComponent } from '../button/button-component'
import { Pencil, Lock, Trash } from '../icons/icons'
import { Dropdown } from './dropdown'

const meta: Meta<typeof Dropdown> = {
  component: Dropdown,
  title: 'Components/DropDown',
}
export default meta
type Story = StoryObj<typeof Dropdown>

export const Primary: Story = {
  args: {},
  render: (props) => (
    <Dropdown {...props}>
      <ButtonComponent>Abrir dropdown</ButtonComponent>

      <Dropdown.Items align="left">
        <Dropdown.Item>Editar</Dropdown.Item>

        <Dropdown.Item>Deletar</Dropdown.Item>

        <Dropdown.Item>Resetar Senha</Dropdown.Item>
      </Dropdown.Items>
    </Dropdown>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await userEvent.click(canvas.getByText('Abrir dropdown'))
  },
}

export const WithIcons: Story = {
  args: {},
  render: (props) => (
    <Dropdown {...props}>
      <ButtonComponent>Abrir dropdown</ButtonComponent>

      <Dropdown.Items align="left">
        <Dropdown.Item icon={<Pencil aria-label="editar" />}>Editar</Dropdown.Item>

        <Dropdown.Item icon={<Trash aria-label="deletar" />}>Deletar</Dropdown.Item>

        <Dropdown.Item icon={<Lock aria-label="resetar senha" />}>Resetar Senha</Dropdown.Item>
      </Dropdown.Items>
    </Dropdown>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await userEvent.click(canvas.getByText('Abrir dropdown'))
  },
}
