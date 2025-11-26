export interface GetStorage {
  get: <T>(key: string) => T | null
}

export interface SetStorage {
  set: (key: string, value: object | string) => void
}

export interface RemoveStorage {
  remove: <T>(key: string) => T | null
}

export interface Storage extends SetStorage, GetStorage, RemoveStorage {}
