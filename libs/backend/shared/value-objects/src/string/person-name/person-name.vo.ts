import { Either, left, right } from '../../either'
import { ValueObjectValueInvalidError } from '../../value-object-value-invalid.error'
import { StringValueObject } from '../string-value-object'
import { personNameFormatter } from './person-name.formatter'
import { isPersonNameValid } from './person-name.validator'

export const ANONYMIZED_PERSON_NAME = 'Usuário Deletado'

export class PersonName extends StringValueObject {
  public isValid(value: string): boolean {
    return isPersonNameValid(value)
  }

  public format(value: string): string {
    return personNameFormatter(value)
  }

  public toString(): string {
    return this.value
  }

  public static create(value: string): Either<ValueObjectValueInvalidError, PersonName> {
    try {
      const vo = new PersonName(value, 'PersonName')
      return right(vo)
    } catch (err) {
      if (err instanceof ValueObjectValueInvalidError) return left(err)

      return left(new ValueObjectValueInvalidError(value, this.name))
    }
  }
}
