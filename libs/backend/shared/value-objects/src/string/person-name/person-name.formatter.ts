export function personNameFormatter(input: string) {
  const cleanedString = input.replace(/\s+/g, ' ').trim().toLowerCase()

  const formattedString = cleanedString.replace(
    /\b([a-zà-ú])([a-zà-ú]*)/g,
    (_match, p1, p2) => p1.toUpperCase() + p2
  )

  return formattedString
}
