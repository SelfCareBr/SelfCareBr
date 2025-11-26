import type { Meta, StoryObj } from '@storybook/react'

import { withCustomContainer } from '../utils/with-custom-container'
import { SlideCollapsibleSection } from './slide-collapsible-section'

const meta: Meta<typeof SlideCollapsibleSection> = {
  component: SlideCollapsibleSection,
  title: 'Components/SlideCollapsibleSection',
  tags: ['autodocs'],
}
export default meta
type Story = StoryObj<typeof SlideCollapsibleSection>

export const Default: Story = {
  render: () => (
    <SlideCollapsibleSection defaultOpen>
      <SlideCollapsibleSection.Trigger>Título</SlideCollapsibleSection.Trigger>

      <SlideCollapsibleSection.Content>Conteúdo</SlideCollapsibleSection.Content>
    </SlideCollapsibleSection>
  ),
  decorators: [withCustomContainer('w-[32rem]')],
}
