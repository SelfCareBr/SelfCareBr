import { useState } from 'react'

import { Collapsible, SlideSection } from '@frontend/web/ui'

import { UsercitiesMultiCombobox } from '../user-cities-multi-combobox/user-cities-multi-combobox'

export function UserCitiesFilterSelect() {
  const [selectedCities, setSelectedCities] = useState<string[]>([])

  const handleCitiesChange = (cityIds: string[]) => {
    setSelectedCities(cityIds)
  }

  return (
    <Collapsible defaultOpen={!!selectedCities.length} asChild>
      <SlideSection>
        <SlideSection.TitleContainer>
          <SlideSection.Title className="font-serif text-2xl font-normal">
            Cidades
          </SlideSection.Title>

          <Collapsible.Trigger>
            <Collapsible.Chevron />
          </Collapsible.Trigger>
        </SlideSection.TitleContainer>

        <Collapsible.Content>
          <SlideSection.Content>
            <UsercitiesMultiCombobox selected={selectedCities} onChange={handleCitiesChange} />
          </SlideSection.Content>
        </Collapsible.Content>
      </SlideSection>
    </Collapsible>
  )
}
