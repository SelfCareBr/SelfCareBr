const MAX_LINK_SIZE = 2048
const MIN_LINK_SIZE = 10

export function isLinkValid(link: string): boolean {
  return isValid(link)
}

export function isValid(link: string): boolean {
  const trimmedLink = link.trim()

  if (tooLarge(trimmedLink, MAX_LINK_SIZE) || tooSmall(trimmedLink, MIN_LINK_SIZE)) return false

  if (nonConformant(trimmedLink)) return false

  return true
}

function tooLarge(str: string, maxSize: number): boolean {
  return str.length > maxSize
}

function tooSmall(str: string, minSize: number): boolean {
  return str.length < minSize
}

function nonConformant(link: string): boolean {
  const protocolUrlRegex = /^https?:\/\/[a-zA-Z0-9\-._~:/?#[\]@!$&'()*+,;=%]+$/i
  const wwwUrlRegex = /^www\.[a-zA-Z0-9\-._~:/?#[\]@!$&'()*+,;=%]+$/i
  const bareDomainRegex = /^[a-zA-Z0-9-]+\.[a-zA-Z0-9\-._~:/?#[\]@!$&'()*+,;=%]+$/

  return !protocolUrlRegex.test(link) && !bareDomainRegex.test(link) && !wwwUrlRegex.test(link)
}
