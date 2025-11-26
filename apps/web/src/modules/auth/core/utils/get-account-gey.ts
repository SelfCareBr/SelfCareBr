import { getStringHashHex } from '@frontend/common/utils'

import { baseAccountModel } from '../../domain/models/account.model'

export const getAccountKey = async () => {
  const accountModelHashHex = await getStringHashHex(JSON.stringify(baseAccountModel))
  return `pass_gourmet:${accountModelHashHex}`
}
