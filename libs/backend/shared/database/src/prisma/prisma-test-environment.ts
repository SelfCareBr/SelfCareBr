import { EnvironmentContext, JestEnvironmentConfig } from '@jest/environment'
import * as dotenv from 'dotenv'
import NodeEnvironment from 'jest-environment-node'
import { exec } from 'node:child_process'
import * as crypto from 'node:crypto'
import * as util from 'node:util'
import { resolve } from 'path'
import { Client } from 'pg'

dotenv.config({ path: resolve(__dirname, '.env') })

const execSync = util.promisify(exec)

const prismaBinary = resolve('./node_modules', '.bin', 'prisma')

export default class PrismaTestEnvironment extends NodeEnvironment {
  private schema: string
  private connectionString: string
  private resetDatabaseUrl: string

  constructor({ globalConfig, projectConfig }: JestEnvironmentConfig, context: EnvironmentContext) {
    super({ globalConfig, projectConfig }, context)

    this.resetDatabaseUrl = process.env.DATABASE_URL as string

    this.schema = `test_${crypto.randomUUID()}`
    this.connectionString = `${process.env.DATABASE_URL}?schema=${this.schema}&connection_limit=0`
  }

  async setup() {
    process.env.DATABASE_URL = this.connectionString
    this.global.process.env.DATABASE_URL = this.connectionString
    process.env.USE_REAL_PRISMA_CLIENT = 'true'
    this.global.process.env.USE_REAL_PRISMA_CLIENT = 'true'

    await execSync(`${prismaBinary} db push`, {
      env: {
        ...process.env,
        DATABASE_URL: this.connectionString,
        DIRECT_DATABASE_URL: this.connectionString,
      },
    })

    await execSync(`${prismaBinary} migrate deploy`)

    return super.setup()
  }

  async teardown() {
    const client = new Client({
      connectionString: this.connectionString,
    })

    await client.connect()
    await client.query(`DROP SCHEMA IF EXISTS "${this.schema}" CASCADE`)
    await client.end()

    process.env.DATABASE_URL = this.resetDatabaseUrl
    this.global.process.env.DATABASE_URL = this.resetDatabaseUrl
  }
}
