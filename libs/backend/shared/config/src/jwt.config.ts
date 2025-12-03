/* eslint-disable no-console */

import { NodeEnvTypes } from './node.config'

if (process.env.NODE_ENV !== NodeEnvTypes.TEST) {
  if (!process.env.JWT_SECRET) {
    console.error('JWT_SECRET not defined in .env')
  }
}

export const jwtConfig = {
  user: {
    accessToken: {
      secret: `${process.env.JWT_SECRET}JUATS`,
      expiresIn: '15m',
    },
    refreshToken: {
      secret: `${process.env.JWT_SECRET}JURTS`,
      expiresIn: '30d',
    },
    signupToken: {
      secret: `${process.env.JWT_SECRET}JUSTS`,
      expiresIn: '15m',
    },
    forgotToken: {
      secret: `${process.env.JWT_SECRET}JUFTS`,
      expiresIn: '15m',
    },
    updateToken: {
      secret: `${process.env.JWT_SECRET}JUUTS`,
      expiresIn: '15m',
    },
    deleteToken: {
      secret: `${process.env.JWT_SECRET}JUDTS`,
      expiresIn: '15m',
    },
  },
  psychologist: {
    accessToken: {
      secret: `${process.env.JWT_SECRET}JUATS`,
      expiresIn: '15m',
    },
    refreshToken: {
      secret: `${process.env.JWT_SECRET}JURTS`,
      expiresIn: '30d',
    },
    signupToken: {
      secret: `${process.env.JWT_SECRET}JUSTS`,
      expiresIn: '15m',
    },
    forgotToken: {
      secret: `${process.env.JWT_SECRET}JUFTS`,
      expiresIn: '15m',
    },
    updateToken: {
      secret: `${process.env.JWT_SECRET}JUUTS`,
      expiresIn: '15m',
    },
    deleteToken: {
      secret: `${process.env.JWT_SECRET}JUDTS`,
      expiresIn: '15m',
    },
  },
}
