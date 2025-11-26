import type { Meta, StoryObj } from '@storybook/react'

import { Tab } from './composition/tab'
import { Tabs } from './tabs'

const meta: Meta<typeof Tabs> = {
  component: Tabs,
  title: 'Components/ Tabs',
  tags: ['autodocs'],
}
export default meta
type Story = StoryObj<typeof Tabs & typeof Tab>

export const Primary: Story = {
  args: {
    mode: 'outlined',
    isDisabled: false,
  },
  argTypes: {
    mode: {
      options: ['rounded', 'outlined'],
      control: { type: 'radio' },
      defaultValue: 'outlined',
    },
  },
  render: ({ mode }) => (
    <Tabs>
      <Tabs.List mode={mode}>
        <Tabs.Tab>Pessoa Jurídica</Tabs.Tab>

        <Tabs.Tab>Pessoa Física</Tabs.Tab>
      </Tabs.List>

      <Tabs.Panels>
        <Tabs.Panel>Pessoa Jurídica Tab</Tabs.Panel>

        <Tabs.Panel>Pessoa Física Tab</Tabs.Panel>
      </Tabs.Panels>
    </Tabs>
  ),
}

export const Disabled: Story = {
  args: {
    mode: 'outlined',
    isDisabled: false,
  },
  render: ({ mode }) => (
    <Tabs>
      <Tabs.List mode={mode}>
        <Tabs.Tab>Pessoa Jurídica</Tabs.Tab>

        <Tabs.Tab isDisabled>Pessoa Física</Tabs.Tab>
      </Tabs.List>

      <Tabs.Panels>
        <Tabs.Panel>Pessoa Jurídica Tab</Tabs.Panel>

        <Tabs.Panel>Pessoa Física Tab</Tabs.Panel>
      </Tabs.Panels>
    </Tabs>
  ),
}
