import { ValidationData } from './validation'

export interface FieldValidator {
  field: string
  validate: (input: ValidationData) => Error | null
}
