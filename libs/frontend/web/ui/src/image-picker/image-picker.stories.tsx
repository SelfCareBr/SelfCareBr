import type { Meta, StoryObj } from '@storybook/react'

import { ImagePicker } from './image-picker'

const meta: Meta<typeof ImagePicker> = {
  component: ImagePicker,
  title: 'Components/ImagePicker',
  tags: ['autodocs'],
}
export default meta
type Story = StoryObj<typeof ImagePicker>

export const Primary: Story = {
  args: {},
}
