/* eslint-disable no-console */
export enum NodeEnvTypes {
  DEVELOPMENT = 'development',
  TEST = 'test',
  PRODUCTION = 'production',
}

if (!process.env.NODE_ENV) {
  console.error('NODE_ENV must be defined')
} else if (!Object.values(NodeEnvTypes)?.includes(process.env.NODE_ENV as NodeEnvTypes)) {
  console.error("NODE_ENV isn't valid")
}

export const nodeConfig = {
  env: process.env.NODE_ENV ?? NodeEnvTypes.PRODUCTION,
}
