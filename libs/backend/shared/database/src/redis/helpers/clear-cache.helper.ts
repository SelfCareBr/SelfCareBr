/* eslint-disable no-console */
import 'dotenv/config'

import { appConfig } from '@backend/shared/config'

import { RedisConnection } from '..'

async function clearCache() {
  const redisCacheConnection = new RedisConnection({
    ...appConfig.cache.redis,
    type: 'CACHE',
  })

  const cacheClient = redisCacheConnection.getCacheClient()

  const keys = await cacheClient.keys('cache:*')

  if (keys.length === 0) {
    console.log('[CACHE] Cache already empty')
    return
  }

  await cacheClient
    .del(keys)
    .then(() => {
      console.log('[CACHE] Clear ✅')
    })
    .catch((e) => {
      console.log('[CACHE] Clear Error ❌')
      console.log('[CACHE] ', e)
    })
}

clearCache().finally(() => {
  process.exit()
})
