export function isJwtValid(token: string) {
  if (!isJWT(token)) return false
  return true
}

function isJWT(token: string) {
  const dotSplit = token.split('.')
  const len = dotSplit.length

  if (len > 3 || len < 2) {
    return false
  }

  return dotSplit.reduce((acc, currElem) => acc && isBase64(currElem, { urlSafe: true }), true)
}

// eslint-disable-next-line no-useless-escape
const notBase64 = /[^A-Z0-9+\/=]/i
// eslint-disable-next-line no-useless-escape
const urlSafeBase64 = /^[A-Z0-9_\-]*$/i

const defaultBase64Options = {
  urlSafe: false,
}

function isBase64(str: string, options: any) {
  options = merge(options, defaultBase64Options)
  const len = str.length

  if (options.urlSafe) {
    return urlSafeBase64.test(str)
  }

  if (len % 4 !== 0 || notBase64.test(str)) {
    return false
  }

  const firstPaddingChar = str.indexOf('=')
  return (
    firstPaddingChar === -1 ||
    firstPaddingChar === len - 1 ||
    (firstPaddingChar === len - 2 && str[len - 1] === '=')
  )
}

function merge(obj: any = {}, defaults: any) {
  for (const key in defaults) {
    if (typeof obj[key] === 'undefined') {
      obj[key] = defaults[key]
    }
  }
  return obj
}
