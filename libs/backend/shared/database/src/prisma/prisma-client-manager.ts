import { Prisma, PrismaClient } from '@prisma/client'

import { ContextProviderInterface } from '../context'

export class PrismaClientManager {
  private prisma: PrismaClient
  private contextProvider: ContextProviderInterface

  constructor(prisma: PrismaClient, contextProvider: ContextProviderInterface) {
    this.prisma = prisma
    this.contextProvider = contextProvider
  }

  getClient(): Prisma.TransactionClient {
    const prisma = this.contextProvider.get() as Prisma.TransactionClient
    if (prisma) {
      return prisma
    } else {
      return this.prisma
    }
  }
}
