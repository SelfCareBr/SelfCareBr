import { appConfig, appConfigTypes } from '@backend/shared/config'

import { CacheProviderInterface, InMemoryCacheProvider, RedisCacheProvider } from '.'

export function makeCacheProvider(): CacheProviderInterface {
  if (
    appConfig.node.env === appConfigTypes.node.TEST ||
    appConfig.cache.driver === appConfigTypes.cache.InMemory
  ) {
    return new InMemoryCacheProvider(appConfig.cache.isActivated)
  } else if (appConfig.cache.driver === appConfigTypes.cache.Redis) {
    return new RedisCacheProvider(appConfig.cache.isActivated)
  }

  // eslint-disable-next-line no-console
  console.log('Erro ao montar CacheProvider')
  process.exit()
}
