import type { Meta, StoryObj } from '@storybook/react'

import { withCustomContainer } from '../utils/with-custom-container'
import { SlideSection } from './slide-section'

const meta: Meta<typeof SlideSection> = {
  component: SlideSection,
  title: 'Components/SlideSection',
  tags: ['autodocs'],
}
export default meta
type Story = StoryObj<typeof SlideSection>

export const Default: Story = {
  render: () => (
    <SlideSection>
      <SlideSection.TitleContainer>
        <SlideSection.Title>Fornecedores</SlideSection.Title>
      </SlideSection.TitleContainer>

      <SlideSection.Content>This is the Content</SlideSection.Content>
    </SlideSection>
  ),
  decorators: [withCustomContainer('w-[32rem]')],
}
