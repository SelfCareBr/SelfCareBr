import { ValueObject } from '../value-objects'

export abstract class NumberValueObject extends ValueObject<number> {
  protected isTypeValid(value: any): boolean {
    const isTypeValue = typeof value === 'number'
    const isUndefined = !value && value !== 0

    return isTypeValue && !isUndefined
  }

  protected format(value: number): number {
    return value
  }
}
