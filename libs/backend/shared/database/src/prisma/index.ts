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
const adapter = new PrismaPg(pool)
const prisma = new PrismaClient({ adapter })

if (appConfig.node.env !== appConfigTypes.node.TEST) {
  prisma.$queryRaw`SELECT 1`
    .then(() => {
      console.log('[PRISMA] Connected')
    })
    .catch((err) => {
      console.log('[PRISMA] Connection error: ' + err)
    })
}

export { prisma }
