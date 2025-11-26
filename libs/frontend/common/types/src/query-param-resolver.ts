export type QueryParamResolver<T> = {
  toState: (value: string | null) => T
  toParam: (value: T) => string | null
}
