import { HashProviderInterface } from '../hash-provider.interface'

export class FakeHashProvider implements HashProviderInterface {
  public async generateHash(payload: string): Promise<string> {
    return 'hashed-' + payload
  }

  public async compareHash(payload: string, hashed: string): Promise<boolean> {
    return 'hashed-' + payload === hashed
  }
}
