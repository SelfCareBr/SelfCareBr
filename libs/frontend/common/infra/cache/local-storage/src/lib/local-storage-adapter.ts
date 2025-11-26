import { SetStorage, GetStorage, RemoveStorage } from '@frontend/common/protocols'

export class LocalStorageAdapter implements SetStorage, GetStorage, RemoveStorage {
  set(key: string, value: object | string): void {
    if (value) {
      localStorage.setItem(key, JSON.stringify(value))
    } else {
      localStorage.removeItem(key)
    }
  }

  get(key: string): any {
    const storedValue = localStorage.getItem(key)
    return storedValue ? JSON.parse(storedValue) : null
  }

  remove(key: string): any {
    localStorage.removeItem(key)
  }
}
