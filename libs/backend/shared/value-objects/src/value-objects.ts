import { ValueObjectValueInvalidError } from './value-object-value-invalid.error'

export abstract class ValueObject<Value = any> {
  protected readonly _value: Value
  protected _name: string

  protected constructor(value: Value, name: string) {
    this._name = name

    if (!this.isTypeValid(value)) throw new ValueObjectValueInvalidError(value, this._name)

    if (!this.isValid(value)) throw new ValueObjectValueInvalidError(value, this._name)

    this._value = this.format(value)
    Object.freeze(this._value)
  }

  protected abstract isTypeValid(value: Value): boolean
  protected abstract isValid(value: Value): boolean
  protected abstract format(value: Value): Value
  protected abstract toString(): string

  public get value(): Value {
    return this._value
  }

  public get name(): string {
    return this._name
  }
}
