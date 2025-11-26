export type SaveInput = {
  key: string
  value: any
}
export interface CacheProviderInterface {
  save(input: SaveInput): Promise<void>
  recover<T>(key: string): Promise<T | null>
  recoverMany<T>(prefix: string): Promise<T[]>
  getKeysByPrefix(prefix: string): Promise<string[]>
  invalidate(key: string): Promise<void>
  invalidatePrefix(prefix: string): Promise<void>
}
