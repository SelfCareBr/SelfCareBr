import { hash, compare } from 'bcrypt'

import { HashProviderInterface } from '../hash-provider.interface'

export class BCryptHashProvider implements HashProviderInterface {
  public async generateHash(payload: string): Promise<string> {
    return hash(payload, 12)
  }

  public async compareHash(payload: string, hashed: string): Promise<boolean> {
    return compare(payload, hashed)
  }
}
