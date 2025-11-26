export function isFunction(obj: unknown): obj is 'function' {
  return typeof obj === 'function'
}
