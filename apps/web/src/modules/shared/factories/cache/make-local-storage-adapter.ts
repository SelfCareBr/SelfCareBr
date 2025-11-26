import { LocalStorageAdapter } from '@frontend/common/infra/cache/local-storage'

export const makeLocalStorageAdapter = (): LocalStorageAdapter => new LocalStorageAdapter()
