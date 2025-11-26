import { useState } from 'react'

import type { Meta, StoryObj } from '@storybook/react'

import { MultiSelect, MultiSelectProps } from './multi-select'

const meta: Meta<typeof MultiSelect> = {
  component: MultiSelect,
  title: 'Components/MultiSelect',
  tags: ['autodocs'],
}
export default meta
type Story = StoryObj<typeof MultiSelect>

const makeMultiSelect = (props?: Partial<MultiSelectProps>) => () => {
  const [multiSelect, setMultiSelect] = useState<string[]>(props?.value ?? [])

  return (
    <>
      <MultiSelect value={multiSelect} onChange={setMultiSelect}>
        <label htmlFor="select-all" className="flex gap-2">
          <MultiSelect.SelectAll id="select-all" data-testid="select-all" />

          <span>Selecionar todos</span>
        </label>

        <label htmlFor="admin" className="flex gap-2">
          <MultiSelect.Option id="admin" option="admin" />

          <span>Administrador</span>
        </label>

        <label htmlFor="user" className="flex gap-2">
          <MultiSelect.Option id="user" option="user" />

          <span>Usuário</span>
        </label>
      </MultiSelect>

      <span className="mt-4 block h-4 text-light-gray">{JSON.stringify(multiSelect)}</span>
    </>
  )
}

export const Default: Story = {
  render: makeMultiSelect(),
}

export const Selected: Story = {
  render: makeMultiSelect({ value: ['admin', 'user'] }),
}
