export const pluralizeString = (count: number, singular: string, plural: string): string => {
  return count > 1 ? plural : singular
}
