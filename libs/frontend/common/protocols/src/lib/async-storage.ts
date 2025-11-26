export interface GetAsyncStorage {
  get: <T>(key: string) => Promise<T | null>
}

export interface SetAsyncStorage {
  set: (key: string, value: object | string) => Promise<void>
}

export interface RemoveAsyncStorage {
  remove: (key: string) => Promise<void>
}

export interface AsyncStorage extends SetAsyncStorage, GetAsyncStorage, RemoveAsyncStorage {}
