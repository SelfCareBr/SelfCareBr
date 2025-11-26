import { Either } from '@shared/contracts'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function throwLeft<L, R, Args extends any[]>(
  fn: (...args: Args) => Promise<Either<L, R>>
): (...args: Args) => Promise<R> {
  return async (...args: Args) => {
    const result = await fn(...args)

    if (result.isLeft()) {
      throw result.value
    }
    return result.value
  }
}
