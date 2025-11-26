import type { Meta, StoryObj } from '@storybook/react'

import { ButtonComponent } from '../button/button-component'
import { withCustomContainer } from '../utils/with-custom-container'
import { Tooltip } from './tooltip'

const meta: Meta<typeof Tooltip> = {
  title: 'Components/ToolTip',
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof Tooltip>

export const Primary: Story = {
  decorators: [withCustomContainer('h-[100px]')],
  render: () => (
    <Tooltip.Provider>
      <Tooltip.Root>
        <Tooltip.Trigger asChild>
          <ButtonComponent isDisabled>Cadastrar</ButtonComponent>
        </Tooltip.Trigger>

        <Tooltip.Portal>
          <Tooltip.Content side="bottom" sideOffset={5}>
            <Tooltip.Container>Add to library</Tooltip.Container>
          </Tooltip.Content>
        </Tooltip.Portal>
      </Tooltip.Root>
    </Tooltip.Provider>
  ),
}
