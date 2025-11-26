import { ValueObject } from '../value-objects'

export abstract class BooleanValueObject extends ValueObject<boolean> {
  protected isTypeValid(value: any): boolean {
    const isTypeValue = typeof value === 'boolean'

    return isTypeValue
  }

  protected format(value: boolean): boolean {
    return value
  }

  public toString(): string {
    return this.value.toString()
  }
}
