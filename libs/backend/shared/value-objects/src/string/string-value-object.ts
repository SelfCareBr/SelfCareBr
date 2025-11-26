import { ValueObject } from '../value-objects'

export abstract class StringValueObject extends ValueObject<string> {
  protected isTypeValid(value: any): boolean {
    const isTypeValue = typeof value === 'string'
    const isUndefined = !value

    return isTypeValue && !isUndefined
  }

  public toString(): string {
    return this.value
  }
}
