import { Either, left, right } from '../../either'
import { ValueObjectValueInvalidError } from '../../value-object-value-invalid.error'
import { StringValueObject } from '../string-value-object'
import { isLinkValid } from './link.validator'

export class Link extends StringValueObject {
  public isValid(link: string): boolean {
    return isLinkValid(link)
  }

  public format(link: string): string {
    const normalizedLink = link
      .trim()
      .replaceAll(' ', '')
      .replace(/^https?:\/\//i, '')

    return normalizedLink
  }

  public toString(): string {
    return this.value
  }

  public toHttps(): string {
    return `https://${this.value}`
  }

  public static create(value: string): Either<ValueObjectValueInvalidError, Link> {
    try {
      const vo = new Link(value, 'Link')
      return right(vo)
    } catch (err) {
      if (err instanceof ValueObjectValueInvalidError) return left(err)

      return left(new ValueObjectValueInvalidError(value, this.name))
    }
  }
}
