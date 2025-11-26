import { ValueObjectValueInvalidError } from '../../value-object-value-invalid.error'
import { AddressNeighborhood } from './neighborhood.vo'

const VALID_NEIGHBORHOOD = 'Centro'
const INVALID_NEIGHBORHOOD_SHORT = 'A'
const INVALID_NEIGHBORHOOD_LONG = 'A'.repeat(61)

describe('Value object - AddressNeighborhood', () => {
  test('deve aceitar um bairro válido', () => {
    const neighborhoodOrError = AddressNeighborhood.create(VALID_NEIGHBORHOOD)

    expect(neighborhoodOrError.isRight()).toBeTruthy()
    expect(neighborhoodOrError.value).toBeInstanceOf(AddressNeighborhood)

    const neighborhood = neighborhoodOrError.value as AddressNeighborhood
    expect(neighborhood.value).toEqual(VALID_NEIGHBORHOOD)
  })

  test('deve aceitar um bairro com o tamanho mínimo', () => {
    const minNeighborhood = 'AB'
    const neighborhoodOrError = AddressNeighborhood.create(minNeighborhood)

    expect(neighborhoodOrError.isRight()).toBeTruthy()
    expect(neighborhoodOrError.value).toBeInstanceOf(AddressNeighborhood)

    const neighborhood = neighborhoodOrError.value as AddressNeighborhood
    expect(neighborhood.value).toEqual(minNeighborhood)
  })

  test('deve aceitar um bairro com o tamanho máximo', () => {
    const maxNeighborhood = 'A'.repeat(60)
    const neighborhoodOrError = AddressNeighborhood.create(maxNeighborhood)

    expect(neighborhoodOrError.isRight()).toBeTruthy()
    expect(neighborhoodOrError.value).toBeInstanceOf(AddressNeighborhood)

    const neighborhood = neighborhoodOrError.value as AddressNeighborhood
    expect(neighborhood.value).toEqual(maxNeighborhood)
  })

  test('não deve aceitar um bairro muito curto', () => {
    const neighborhoodOrError = AddressNeighborhood.create(INVALID_NEIGHBORHOOD_SHORT)

    expect(neighborhoodOrError.isLeft()).toBeTruthy()
    expect(neighborhoodOrError.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('não deve aceitar um bairro muito longo', () => {
    const neighborhoodOrError = AddressNeighborhood.create(INVALID_NEIGHBORHOOD_LONG)

    expect(neighborhoodOrError.isLeft()).toBeTruthy()
    expect(neighborhoodOrError.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('não deve aceitar um bairro com apenas espaços em branco', () => {
    const neighborhoodOrError = AddressNeighborhood.create('   ')

    expect(neighborhoodOrError.isLeft()).toBeTruthy()
    expect(neighborhoodOrError.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('não deve aceitar string vazia', () => {
    const neighborhoodOrError = AddressNeighborhood.create('')

    expect(neighborhoodOrError.isLeft()).toBeTruthy()
    expect(neighborhoodOrError.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('não deve criar um AddressNeighborhood que não seja uma string', () => {
    const neighborhoodOrError = AddressNeighborhood.create(123 as any)

    expect(neighborhoodOrError.isLeft()).toBeTruthy()
    expect(neighborhoodOrError.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('deve remover espaços em branco nas extremidades', () => {
    const neighborhoodOrError = AddressNeighborhood.create('  Centro  ')

    expect(neighborhoodOrError.isRight()).toBeTruthy()
    expect(neighborhoodOrError.value).toBeInstanceOf(AddressNeighborhood)

    const neighborhood = neighborhoodOrError.value as AddressNeighborhood
    expect(neighborhood.value).toEqual('Centro')
  })

  test('deve aceitar bairros com espaços no meio', () => {
    const neighborhoodOrError = AddressNeighborhood.create('Vila Nova')

    expect(neighborhoodOrError.isRight()).toBeTruthy()
    expect(neighborhoodOrError.value).toBeInstanceOf(AddressNeighborhood)

    const neighborhood = neighborhoodOrError.value as AddressNeighborhood
    expect(neighborhood.value).toEqual('Vila Nova')
  })

  test('deve aceitar bairros com caracteres especiais', () => {
    const neighborhoodOrError = AddressNeighborhood.create('São João')

    expect(neighborhoodOrError.isRight()).toBeTruthy()
    expect(neighborhoodOrError.value).toBeInstanceOf(AddressNeighborhood)

    const neighborhood = neighborhoodOrError.value as AddressNeighborhood
    expect(neighborhood.value).toEqual('São João')
  })

  test('deve formatar para string corretamente', () => {
    const neighborhoodOrError = AddressNeighborhood.create(VALID_NEIGHBORHOOD)

    expect(neighborhoodOrError.isRight()).toBeTruthy()
    expect(neighborhoodOrError.value).toBeInstanceOf(AddressNeighborhood)

    const neighborhood = neighborhoodOrError.value as AddressNeighborhood
    expect(neighborhood.toString()).toEqual(VALID_NEIGHBORHOOD)
  })
})
