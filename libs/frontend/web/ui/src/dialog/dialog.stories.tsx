import React, { useState } from 'react'

import type { Meta, StoryObj } from '@storybook/react'
import { Decorator } from '@storybook/react'
import { userEvent, within } from '@storybook/testing-library'

import { ButtonComponent } from '../button/button-component'
import { Dialog } from './dialog'

const meta: Meta<typeof Dialog> = {
  title: 'Components/Dialog',
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof Dialog>

export const Default: Story = {
  decorators: [withOpenButton()],
  render: (props, context) => {
    const { isOpen, onClose } = context
    return (
      <Dialog {...props} isOpen={isOpen} onClose={onClose}>
        <div className="flex items-center justify-between">
          <Dialog.Title> Title </Dialog.Title>

          <Dialog.Close onClick={onClose} />
        </div>

        <Dialog.Message>
          Lorem ipsum dolor sit amet consectetur. Aliquam vel praesent neque viverra nullam et
          facilisis a.
        </Dialog.Message>

        <Dialog.Actions alignItems="left">
          <Dialog.Button onClick={onClose}>Button</Dialog.Button>
        </Dialog.Actions>
      </Dialog>
    )
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await userEvent.click(canvas.getByText('Abrir Dialog'))
  },
}

export const WithTwoActions: Story = {
  decorators: [withOpenButton()],
  render: (props, context) => {
    const { isOpen, onClose } = context
    return (
      <Dialog {...props} isOpen={isOpen} onClose={onClose}>
        <Dialog.Title> Title </Dialog.Title>

        <Dialog.Message>
          Lorem ipsum dolor sit amet consectetur. Aliquam vel praesent neque viverra nullam et
          facilisis a.
        </Dialog.Message>

        <Dialog.Actions alignItems="center">
          <Dialog.Button onClick={onClose}>Button</Dialog.Button>

          <Dialog.Button onClick={onClose}>Button</Dialog.Button>
        </Dialog.Actions>
      </Dialog>
    )
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await userEvent.click(canvas.getByText('Abrir Dialog'))
  },
}

function withOpenButton(): Decorator {
  return (Story) => {
    const [isOpen, setIsOpen] = useState(false)

    function closeModal() {
      setIsOpen(false)
    }

    function openModal() {
      setIsOpen(true)
    }

    return (
      <>
        <div className="fixed inset-0 flex items-center justify-center">
          <ButtonComponent color="primary" type="button" onClick={openModal}>
            Abrir Dialog
          </ButtonComponent>
        </div>

        <Story isOpen={isOpen} onClose={closeModal} />
      </>
    )
  }
}
