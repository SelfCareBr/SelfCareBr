export interface ContextProviderInterface {
  get<Client>(): Client
  set<Client>(client: Client): Client
  run(fn: () => Promise<any>): any
}
