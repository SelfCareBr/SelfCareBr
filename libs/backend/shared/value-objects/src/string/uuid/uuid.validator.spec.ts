import * as crypto from 'node:crypto'

import { isUUIDValid } from './uuid.validator'

describe('Validator - UUID', () => {
  test('não deve aceitar um UUID que não é do tipo UUID', () => {
    const uuid = 'a24a6ea4-ce75-4665-a070'
    expect(isUUIDValid(uuid)).toEqual(false)
  })

  test('Deve aceitar um UUID que é do tipo UUID', () => {
    const uuid1 = 'a24a6ea4-ce75-4665-a070-57453082c256'
    const uuid2 = crypto.randomUUID()

    expect(isUUIDValid(uuid1)).toBeTruthy()
    expect(isUUIDValid(uuid2)).toBeTruthy()
  })
})
