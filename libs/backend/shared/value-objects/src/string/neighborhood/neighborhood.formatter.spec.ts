import { neighborhoodFormatter } from './neighborhood.formatter'

describe('AddressNeighborhood formatter', () => {
  test('deve remover espaços em branco nas extremidades', () => {
    const formattedNeighborhood = neighborhoodFormatter('  Centro  ')
    expect(formattedNeighborhood).toEqual('Centro')
  })

  test('deve remover espaços em branco apenas no início', () => {
    const formattedNeighborhood = neighborhoodFormatter('  Centro')
    expect(formattedNeighborhood).toEqual('Centro')
  })

  test('deve remover espaços em branco apenas no final', () => {
    const formattedNeighborhood = neighborhoodFormatter('Centro  ')
    expect(formattedNeighborhood).toEqual('Centro')
  })

  test('deve manter espaços entre palavras', () => {
    const formattedNeighborhood = neighborhoodFormatter('  Vila Nova  ')
    expect(formattedNeighborhood).toEqual('Vila Nova')
  })

  test('deve manter o bairro sem alterações quando não há espaços extras', () => {
    const formattedNeighborhood = neighborhoodFormatter('Centro')
    expect(formattedNeighborhood).toEqual('Centro')
  })

  test('deve lidar com string vazia', () => {
    const formattedNeighborhood = neighborhoodFormatter('')
    expect(formattedNeighborhood).toEqual('')
  })

  test('deve lidar com string com apenas espaços', () => {
    const formattedNeighborhood = neighborhoodFormatter('   ')
    expect(formattedNeighborhood).toEqual('')
  })
})
