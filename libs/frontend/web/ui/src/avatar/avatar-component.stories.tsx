import type { Meta, StoryObj } from '@storybook/react'

import { AvatarComponent } from './avatar-component'

const meta: Meta<typeof AvatarComponent> = {
  title: 'Components/Avatar',
  component: AvatarComponent,
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof AvatarComponent>

export const Default: Story = {
  args: {
    name: 'John Doe',
    src: 'https://cdn.discordapp.com/attachments/1138085118515351623/1167453815310663690/Avatar.png?ex=654e2f17&is=653bba17&hm=9f5c2ea3ddf922b4c06afca808a064789580d930941ce59f2d4499e5cfbabbd4&',
  },
  argTypes: {
    size: {
      options: ['xsmall', 'small', 'medium', 'large', 'xlarge'],
      control: { type: 'radio' },
    },
  },
}
