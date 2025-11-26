import { useState } from 'react'

import { faker } from '@faker-js/faker'
import { compareStrings, keyBy } from '@frontend/common/utils'
import type { Meta, StoryObj } from '@storybook/react'

import { Check } from '../icons/icons'
import { withCustomContainer } from '../utils/with-custom-container'
import { Combobox } from './combobox'

const meta: Meta<typeof Combobox> = {
  component: Combobox,
  title: 'Components/Combobox',
  tags: ['autodocs'],
}
export default meta
type Story = StoryObj<typeof Combobox>

const users = Array.from({ length: 10 }).map(() => ({
  id: faker.string.uuid(),
  name: faker.person.fullName(),
}))
const usersById = keyBy(users, 'id')

export const Single: Story = {
  render: () => {
    const [search, setSearch] = useState('')

    const [selectedUserId, setSelectedUserId] = useState('')

    const filteredusers = users.filter((user) => compareStrings(user.name, search))

    return (
      <div className="w-min">
        <Combobox value={selectedUserId} onChange={setSelectedUserId}>
          <Combobox.Button className="flex w-64 gap-2 rounded border bg-transparent px-2">
            <Combobox.Input
              displayValue={(value: string) => usersById[value]?.name}
              onChange={(e) => setSearch(e.target.value)}
            />

            <Combobox.Chevron />
          </Combobox.Button>

          <Combobox.Options
            data={filteredusers}
            keyExtractor={(user) => user.id}
            afterLeave={() => setSearch('')}
            renderItem={({ item }) => (
              <Combobox.Option value={item.id}>
                <Combobox.SelectIndicator>
                  <Check />
                </Combobox.SelectIndicator>

                {item.name}
              </Combobox.Option>
            )}
          />
        </Combobox>
      </div>
    )
  },
  decorators: withCustomContainer('h-[20rem]'),
}

export const Multiple: Story = {
  render: () => {
    const [search, setSearch] = useState('')

    const [selectedUserIds, setSelectedUserIds] = useState<string[]>([])

    const filteredusers = users.filter((user) => compareStrings(user.name, search))

    return (
      <>
        <div className="w-min">
          <Combobox value={selectedUserIds} onChange={setSelectedUserIds} multiple>
            <Combobox.Button className="flex w-64 gap-2 rounded border bg-transparent px-2">
              <Combobox.Input onChange={(e) => setSearch(e.target.value)} />

              <Combobox.Chevron />
            </Combobox.Button>

            <Combobox.Options
              data={filteredusers}
              keyExtractor={(user) => user.id}
              afterLeave={() => setSearch('')}
              renderItem={({ item }) => (
                <Combobox.Option value={item.id}>
                  <Combobox.SelectIndicator>
                    <Check />
                  </Combobox.SelectIndicator>

                  {item.name}
                </Combobox.Option>
              )}
            />
          </Combobox>
        </div>

        <span>{selectedUserIds.map((userId) => usersById[userId].name).join(', ')}</span>
      </>
    )
  },
  decorators: withCustomContainer('h-[20rem]'),
}
