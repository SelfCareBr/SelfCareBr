import * as cls from 'cls-hooked'

import { ContextProviderInterface } from '../context-provider.interface'

export class ClsContextProvider implements ContextProviderInterface {
  context: cls.Namespace
  CLIENT_KEY = 'prisma'

  constructor(private name: string) {
    this.context = cls.createNamespace(this.name)
  }

  get<Client>(): Client {
    return this.context.get(this.CLIENT_KEY)
  }

  set<Client>(client: Client): Client {
    return this.context.set(this.CLIENT_KEY, client)
  }

  async run(fn: () => Promise<any>): Promise<any> {
    return this.context.runPromise(fn)
  }
}
