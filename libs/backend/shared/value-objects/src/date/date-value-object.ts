import { ValueObject } from '../value-objects'

export abstract class DateValueObject extends ValueObject<Date> {
  protected isTypeValid(value: any): boolean {
    const isTypeValue = value instanceof Date
    const isUndefined = !value && value !== 0
    const isValidDate = !isNaN(value)

    return isTypeValue && !isUndefined && isValidDate
  }

  protected format(value: Date): Date {
    return value
  }

  public toString(): string {
    const value = this.value
    const day = value.getUTCDate().toString().padStart(2, '0')
    const month = (value.getUTCMonth() + 1).toString().padStart(2, '0')
    const year = value.getUTCFullYear()
    const hours = value.getUTCHours().toString().padStart(2, '0')
    const minutes = value.getUTCMinutes().toString().padStart(2, '0')
    const seconds = value.getUTCSeconds().toString().padStart(2, '0')

    const time = `${hours}:${minutes}:${seconds}`

    return `${day}/${month}/${year} ${time}`
  }
}
