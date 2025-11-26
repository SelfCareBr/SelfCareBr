export const compareStrings = (
  firstString: string | undefined,
  secondString: string | undefined
): boolean => {
  if (!firstString || secondString === undefined) return false

  const normalize = (str: string) => str.toLowerCase().replace(/[.,]/g, '').trim()

  const normalizedFirstString = normalize(firstString)
  const normalizedSecondString = normalize(secondString)

  return normalizedFirstString.includes(normalizedSecondString)
}
