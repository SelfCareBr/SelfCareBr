import { Readable } from 'stream'

interface File {
  fieldname?: string
  originalname?: string
  encoding?: string
  mimetype?: string
  size?: number
  stream?: Readable
  destination?: string
  filename: string
  path?: string
  buffer?: Buffer
}
export interface User {
  id: any
}

export interface HttpRequest {
  user?: User
  file?: File
  files?: File[]
  body?: any
  rawBody?: Buffer
  headers?: any
  params?: any
  query?: any
  ip?: string
  originalUrl?: string
}
