import { Prisma, PrismaClient } from '@prisma/client'

import { ContextProviderInterface } from '../context'
import { TransactionScope } from '../contracts/transaction-scope'
export class PrismaTransactionScope implements TransactionScope {
  private readonly MAX_RETRIES = 5

  constructor(
    private readonly prisma: PrismaClient,
    private readonly contextProvider: ContextProviderInterface
  ) {}

  async run(fn: () => Promise<any>): Promise<any> {
    let retries = 0
    const prisma = this.contextProvider.get() as Prisma.TransactionClient

    while (retries < this.MAX_RETRIES) {
      try {
        if (prisma) {
          return await fn()
        } else {
          return await this.prisma.$transaction(
            async (prisma) => {
              return this.contextProvider.run(async () => {
                this.contextProvider.set(prisma)
                try {
                  return await fn()
                } catch (error) {
                  this.contextProvider.set(null)
                  throw error
                }
              })
            },
            {
              isolationLevel: Prisma.TransactionIsolationLevel.ReadCommitted,
            }
          )
        }
      } catch (error) {
        if (
          error instanceof Prisma.PrismaClientKnownRequestError &&
          ['P2028', 'P2034'].includes(error.code)
        ) {
          retries++
          if (retries >= this.MAX_RETRIES) throw error
          continue
        }
        throw error
      }
    }
  }
}
