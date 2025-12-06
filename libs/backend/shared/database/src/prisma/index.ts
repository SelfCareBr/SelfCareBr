/* eslint-disable no-console */

import { appConfig, appConfigTypes } from '@backend/shared/config'
import { PrismaPg } from '@prisma/adapter-pg'
import { PrismaClient } from '@prisma/client'
import pg from 'pg'

export * from './prisma-client-manager'
export * from './prisma-transaction-scope'
export * from './fake-transaction-scope'

const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
})

const isJest = Boolean(process.env.JEST_WORKER_ID)
const useRealPrismaClient = process.env.USE_REAL_PRISMA_CLIENT === 'true'
const isTestRuntime = isJest || appConfig.node.env === appConfigTypes.node.TEST

const shouldUseStub =
  !useRealPrismaClient &&
  (isTestRuntime || typeof PrismaClient !== 'function' || PrismaClient === (undefined as any))

const prisma = shouldUseStub
  ? ({} as unknown as PrismaClient)
  : new PrismaClient({ adapter: new PrismaPg(pool) })

if (!shouldUseStub && appConfig.node.env !== appConfigTypes.node.TEST && !isJest) {
  prisma.$queryRaw`SELECT 1`
    .then(() => {
      console.log('[PRISMA] Connected')
    })
    .catch((err) => {
      console.log('[PRISMA] Connection error: ' + err)
    })
}

export { prisma }
