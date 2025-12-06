import { NodeEnvTypes } from './node.config'

/* eslint-disable no-console */
export enum ApiEnvTypes {
  DEVELOPMENT = 'development',
  STAGING = 'staging',
  PRODUCTION = 'production',
}

if (process.env.NODE_ENV !== NodeEnvTypes.TEST) {
  if (!process.env.API_ENV) {
    console.error('API_ENV must be defined')
  } else if (!Object.values(ApiEnvTypes)?.includes(process.env.API_ENV as ApiEnvTypes)) {
    console.error("API_ENV isn't valid")
  }
}

export const apiConfig = {
  url: process.env.API_URL ?? 'localhost',
  host: (() => {
    const raw = (process.env.API_HOST ?? '0.0.0.0').toLowerCase()
    if (raw === 'local') return '127.0.0.1'
    if (raw === 'public' || raw === 'accessible') return '0.0.0.0'
    return process.env.API_HOST ?? '0.0.0.0'
  })(),
  port: process.env.API_PORT ? Number(process.env.API_PORT) : 8080,
  baseUrl: '/api/v1',
  env: process.env.API_ENV ?? ApiEnvTypes.DEVELOPMENT,
  corsAllowedOrigins: (() => {
    const fromEnv = process.env.CORS_ORIGINS
    if (fromEnv && fromEnv.trim().length > 0) {
      return fromEnv.split(',').map((o) => o.trim())
    }
    const env = process.env.API_ENV as ApiEnvTypes
    if (env === ApiEnvTypes.PRODUCTION) {
      return ['https://usuário.selfcare.app.br']
    }
    if (env === ApiEnvTypes.STAGING) {
      return ['https://usuário.selfcare.dev.br']
    }
    return '*'
  })(),
}
