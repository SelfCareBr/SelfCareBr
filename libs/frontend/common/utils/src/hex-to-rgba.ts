export const hexToRgba = (hex: string, alpha = 1) => {
  if (!hex.match(/\w\w/g)) {
    return ''
  }

  // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
  const [r, g, b] = hex.match(/\w\w/g)!.map((x) => parseInt(x, 16))

  return `rgba(${r},${g},${b},${alpha})`
}
