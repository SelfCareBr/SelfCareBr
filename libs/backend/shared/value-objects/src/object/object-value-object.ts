import { ValueObject } from '../value-objects'

export abstract class ObjectValueObject<Value = any> extends ValueObject<Value> {
  protected isTypeValid(value: any): boolean {
    const isTypeValue = typeof value === 'object'
    const isUndefined = Object.keys(value).length === 0

    return isTypeValue && !isUndefined
  }
}
