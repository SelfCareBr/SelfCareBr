export type Env = {
  PORT: number
  JWT_SECRET: string
  JWT_EXPIRES_IN: string
  DATABASE_URL: string
}

export function readEnv(): Env {
  // dotenv is loaded in app entrypoints
  const {
    PORT = '3333',
    JWT_SECRET = '<JWT_SECRET>',
    JWT_EXPIRES_IN = '15m',
    DATABASE_URL = 'file:./dev.db',
  } = process.env
  return {
    PORT: Number(PORT),
    JWT_SECRET,
    JWT_EXPIRES_IN,
    DATABASE_URL,
  }
}
