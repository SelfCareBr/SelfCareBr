import express, { RequestHandler } from 'express'

export type ExpressJsonMiddlewareOptions = {
  routesToSkip?: string[]
} & Parameters<typeof express.json>[number]

export function expressJsonMiddleware(
  { routesToSkip = [], ...expressJsonOptions } = {} as ExpressJsonMiddlewareOptions
): RequestHandler {
  return (req, res, next) => {
    const shouldSkip = routesToSkip.some((route) => req.originalUrl.includes(route))
    shouldSkip ? next() : express.json(expressJsonOptions)(req, res, next)
  }
}
