import { ChangeEvent, useMemo, useState } from 'react'

import { compareStrings, keyBy } from '@frontend/common/utils'
import { Check, Chip, Combobox, TextField } from '@frontend/web/ui'

export type UserCitiesMultiComboboxProps = {
  selected: string[]
  onChange: (selected: string[]) => void
}

const establishments = [
  {
    id: '1',
    avatar: 'https://example.com/avatar1.png',
    legalName: 'Padaria São João Ltda',
    cnpj: '',
    address: {
      city: '',
      neighborhood: '',
      number: '',
      state: '',
      street: '',
      complement: '',
    },
    createdAt: '2024-01-15T10:30:00Z',
    createdByUser: {
      id: 'emp1',
      name: 'Ana Oliveira',
    },
    numberOfCoupons: 120,
    type: 'Alimentação',
    tags: ['padaria', 'artesanal', 'café'],
  },
  {
    id: '2',
    avatar: null,
    legalName: 'Mercado Central EIRELI',
    cnpj: 98765432000145,
    address: 'Av. Brasil, 456 - Belo Horizonte, MG',
    createdAt: '2024-02-20T08:45:00Z',
    createdByUser: {
      id: 'emp2',
      name: 'Carlos Mendes',
    },
    numberOfCoupons: 300,
    type: 'Supermercado',
    tags: ['varejo', 'atacado'],
  },
  {
    id: '3',
    avatar: 'https://example.com/avatar3.jpg',
    legalName: 'Clínica Vida e Saúde Ltda',
    cnpj: 56789012000133,
    address: 'Rua Saúde, 789 - Curitiba, PR',
    createdAt: '2024-03-05T14:00:00Z',
    createdByUser: {
      id: 'emp3',
      name: 'Fernanda Rocha',
    },
    numberOfCoupons: 45,
    type: 'Saúde',
    tags: ['clínica', 'bem-estar'],
  },
  {
    id: '4',
    avatar: null,
    legalName: 'TechStore Informática ME',
    cnpj: 34567890000177,
    address: 'Rua da Tecnologia, 100 - Campinas, SP',
    createdAt: '2024-04-10T11:20:00Z',
    createdByUser: {
      id: 'emp4',
      name: 'João Pereira',
    },
    numberOfCoupons: 85,
    type: 'Eletrônicos',
    tags: ['computadores', 'acessórios'],
  },
  {
    id: '5',
    avatar: 'https://example.com/avatar5.png',
    legalName: 'Studio Beleza Pura Ltda',
    cnpj: 22334455000122,
    address: 'Rua Estilo, 321 - Recife, PE',
    createdAt: '2024-05-01T09:00:00Z',
    createdByUser: {
      id: 'emp5',
      name: 'Luciana Lima',
    },
    numberOfCoupons: 60,
    type: 'Estética',
    tags: ['beleza', 'cabelereiro', 'spa'],
  },
]

const citiesMock = [
  {
    id: '1',
    cityName: 'São Paulo',
    cep: '01000-000',
    state: 'SP',
    establishments,
    country: 'Brasil',
    createdAt: '2023-01-15T10:30:00Z',
    updatedAt: '2023-01-20T14:45:00Z',
    createdByUser: {
      id: 'emp1',
      name: 'João Silva',
    },
  },
  {
    id: '2',
    cityName: 'Rio de Janeiro',
    cep: '20000-000',
    state: 'RJ',
    country: 'Brasil',
    createdAt: '2023-02-10T09:15:00Z',
    updatedAt: '2023-02-15T11:20:00Z',
    createdByUser: {
      id: 'emp2',
      name: 'Maria Oliveira',
    },
  },
  {
    id: '3',
    cityName: 'Belo Horizonte',
    cep: '30000-000',
    state: 'MG',
    country: 'Brasil',
    createdAt: '2023-03-05T08:00:00Z',
    updatedAt: '2023-03-10T16:30:00Z',
    createdByUser: {
      id: 'emp3',
      name: 'Carlos Souza',
    },
  },
  {
    id: '4',
    cityName: 'Porto Alegre',
    cep: '90000-000',
    state: 'RS',
    country: 'Brasil',
    createdAt: '2023-04-12T13:20:00Z',
    updatedAt: '2023-04-18T10:10:00Z',
    createdByUser: {
      id: 'emp1',
      name: 'João Silva',
    },
  },
  {
    id: '5',
    cityName: 'Salvador',
    cep: '40000-000',
    state: 'BA',
    country: 'Brasil',
    createdAt: '2023-05-20T11:45:00Z',
    updatedAt: '2023-05-25T09:30:00Z',
    createdByUser: {
      id: 'emp4',
      name: 'Ana Santos',
    },
  },
  {
    id: '6',
    cityName: 'Brasília',
    cep: '70000-000',
    state: 'DF',
    country: 'Brasil',

    createdAt: '2023-06-08T14:00:00Z',
    updatedAt: '2023-06-15T08:45:00Z',
    createdByUser: {
      id: 'emp5',
      name: 'Pedro Costa',
    },
  },
]

export default citiesMock

export function UsercitiesMultiCombobox({ selected, onChange }: UserCitiesMultiComboboxProps) {
  const [search, setSearch] = useState('')

  const cityById = keyBy(citiesMock, 'id')

  const filteredCities = useMemo(
    () => citiesMock.filter((city) => compareStrings(city.cityName, search)),
    [search]
  )

  const removeSelectedCity = (cityId: string) => {
    onChange(selected.filter((selectedCityId) => selectedCityId !== cityId))
  }

  return (
    <Combobox value={selected} onChange={onChange} multiple>
      <TextField.Container className="flex-wrap">
        {selected?.map((cityId) => {
          const city = cityById[cityId]
          return (
            <Chip key={city.id} onDelete={() => removeSelectedCity(cityId)}>
              <span>{city.cityName}</span>
            </Chip>
          )
        })}

        <Combobox.Button
          as={Combobox.Input}
          onChange={(e: ChangeEvent<HTMLInputElement>) => setSearch(e.target.value)}
          className="ml-2 w-full"
          placeholder="Tente Divinópolis"
        />
      </TextField.Container>

      <Combobox.Options
        data={filteredCities}
        isLoading={false}
        keyExtractor={(city) => city.id}
        afterLeave={() => setSearch('')}
        renderItem={({ item }) => (
          <Combobox.Option value={item.id}>
            <Combobox.SelectIndicator>
              <Check />
            </Combobox.SelectIndicator>

            {item.cityName}
          </Combobox.Option>
        )}
      />
    </Combobox>
  )
}
