import { Either, left, right } from '../../either'
import { ValueObjectValueInvalidError } from '../../value-object-value-invalid.error'
import { ValueObject } from '../../value-objects'
import { isRawBodyBufferValid } from './raw-body-buffer.validator'

export class RawBodyBuffer extends ValueObject<Buffer> {
  protected isTypeValid(value: Buffer): boolean {
    return Buffer.isBuffer(value)
  }

  protected isValid(value: Buffer): boolean {
    return isRawBodyBufferValid(value)
  }

  protected format(value: Buffer): Buffer {
    return value
  }

  protected toString(): string {
    return `[RawBodyBuffer length=${this.value.length}]`
  }

  public static create(value: Buffer): Either<ValueObjectValueInvalidError, RawBodyBuffer> {
    if (!Buffer.isBuffer(value) || !isRawBodyBufferValid(value)) {
      return left(new ValueObjectValueInvalidError(value, 'RawBodyBuffer'))
    }

    const vo = Object.create(RawBodyBuffer.prototype) as RawBodyBuffer
    ;(vo as any)._name = 'RawBodyBuffer'
    ;(vo as any)._value = value
    return right(vo)
  }
}
