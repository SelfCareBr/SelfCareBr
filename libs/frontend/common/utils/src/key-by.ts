export function keyBy<T, K extends keyof T>(
  array: T[],
  key: K | ((item: T) => string | number)
): Record<string | number, T> {
  return array.reduce(
    (acc, item) => {
      const keyValue = typeof key === 'function' ? key(item) : item[key]
      if (typeof keyValue === 'string' || typeof keyValue === 'number') {
        acc[keyValue] = item
      }
      return acc
    },
    {} as Record<string | number, T>
  )
}
