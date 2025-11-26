import { appConfig } from '@backend/shared/config'
import { expressJsonMiddleware } from '@backend/shared/middlewares'
import cookieParser from 'cookie-parser'
import cors from 'cors'
import express from 'express'
import helmet from 'helmet'
import path from 'path'

import setupRoutes from './routes/routes'

const app = express()

app.disable('x-powered-by')

app.use(
  helmet({
    contentSecurityPolicy: false,
    crossOriginEmbedderPolicy: false,
  })
)
app.use(helmet.frameguard({ action: 'sameorigin' }))
app.use(helmet.noSniff())
app.use(helmet.referrerPolicy({ policy: 'strict-origin-when-cross-origin' }))
app.use(helmet.crossOriginOpenerPolicy())
app.use(helmet.crossOriginResourcePolicy({ policy: 'same-site' }))

const allowedOrigins = appConfig.api.corsAllowedOrigins
const corsOptions: cors.CorsOptions = {
  origin: (origin, callback) => {
    if (!origin) return callback(null, true)
    if (allowedOrigins === '*' || allowedOrigins.includes(origin)) {
      return callback(null, true)
    }
    return callback(new Error('Not allowed by CORS'))
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
}
app.use(cors(corsOptions))
app.options('*', cors(corsOptions))

app.use((req, res, next) => {
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate')
  res.setHeader('Pragma', 'no-cache')
  res.setHeader('Expires', '0')
  next()
})

app.set('view engine', 'ejs')
app.set('views', path.join(__dirname, 'views'))
app.use(cookieParser())
app.use(expressJsonMiddleware())

setupRoutes(app)

export { app }
