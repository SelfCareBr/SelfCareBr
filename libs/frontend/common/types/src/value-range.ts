export type ValueRange<T extends string | Date | number> = {
  from: T | undefined
  to?: T | undefined
}
