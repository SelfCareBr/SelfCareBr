import { ConfirmationCodeObjectiveTypes } from './objective-type.vo'

export function isObjectTypeValid(objectiveType: string) {
  if (!isObjectiveType(objectiveType)) return false
  return true
}

function isObjectiveType(objectiveType: string) {
  return Object.values(ConfirmationCodeObjectiveTypes).includes(
    objectiveType as ConfirmationCodeObjectiveTypes
  )
}
