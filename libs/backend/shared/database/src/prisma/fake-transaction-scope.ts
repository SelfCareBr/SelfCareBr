import { TransactionScope } from '../contracts'

class FakeTransactionScope implements TransactionScope {
  async run(fn: () => Promise<void>): Promise<void> {
    await fn()
  }
}

export { FakeTransactionScope }
