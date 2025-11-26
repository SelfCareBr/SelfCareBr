export type ValidationData = Record<string, unknown>

export interface Validation {
  validate: (input: ValidationData) => ValidationData
}
