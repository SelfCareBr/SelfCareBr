import { useCallback } from 'react'

import { ValidationComposite } from '@frontend/common/helpers/validation-composite'
import { ValidationData } from '@frontend/common/validation/protocols'
import { FieldError } from 'react-hook-form'

export function useValidationResolver(validation: ValidationComposite) {
  return useCallback(
    (data: ValidationData) => {
      try {
        const values = validation.validate(data)
        return {
          values,
          errors: {},
        }
      } catch (errors) {
        const parsedErrors = Object.keys(errors as Record<string, string>).reduce(
          (acc: Record<string, Partial<FieldError>>, currKey) => {
            acc[currKey] = {}
            acc[currKey].message = (errors as Record<string, string>)[currKey]
            return acc
          },
          {}
        )

        return {
          values: {},
          errors: parsedErrors,
        }
      }
    },
    [validation]
  )
}
