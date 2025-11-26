import type { Meta, StoryObj } from '@storybook/react'
import { within, userEvent } from '@storybook/testing-library'

import { YearPicker } from './year-picker'

const meta: Meta<typeof YearPicker> = {
  title: 'Components/YearPicker',
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof YearPicker>

export const Primary: Story = {
  render: () => {
    const { yearPickerInstance } = YearPicker.useInstance()

    return (
      <YearPicker yearPickerInstance={yearPickerInstance}>
        <YearPicker.Trigger asChild>
          <button>{yearPickerInstance.selectedYear}</button>
        </YearPicker.Trigger>

        <YearPicker.Portal>
          <YearPicker.Years />
        </YearPicker.Portal>
      </YearPicker>
    )
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await userEvent.click(canvas.getByRole('button'))
  },
}
