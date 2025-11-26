import { hexToRgba } from './hex-to-rgba'

const makeSut = () => {
  return hexToRgba
}

describe('HexToRGBA', () => {
  test('deve retornar corretamente', () => {
    const sut = makeSut()

    expect(sut('#ffffff')).toBe('rgba(255,255,255,1)')
    expect(sut('#000000')).toBe('rgba(0,0,0,1)')
    expect(sut('#ff0000')).toBe('rgba(255,0,0,1)')
    expect(sut('#00ff00')).toBe('rgba(0,255,0,1)')
    expect(sut('#0000ff')).toBe('rgba(0,0,255,1)')

    expect(sut('#ffffff', 0.5)).toBe('rgba(255,255,255,0.5)')
    expect(sut('#000000', 0.5)).toBe('rgba(0,0,0,0.5)')
    expect(sut('#ff0000', 0.5)).toBe('rgba(255,0,0,0.5)')
    expect(sut('#00ff00', 0.5)).toBe('rgba(0,255,0,0.5)')
    expect(sut('#0000ff', 0.5)).toBe('rgba(0,0,255,0.5)')
  })
})
