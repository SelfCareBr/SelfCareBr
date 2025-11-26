import { resolve } from 'path'
import { config } from 'dotenv'
import { defineConfig } from '@prisma/config'

config({ path: resolve(__dirname, '.env') })

export default defineConfig({
  schema: './libs/backend/shared/database/src/prisma/schema.prisma',
  datasource: {
    url: process.env.DATABASE_URL as string,
    directUrl: process.env.DIRECT_DATABASE_URL as string | undefined,
  },
})
