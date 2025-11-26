export interface AppErrorPayload {
  name: string
  message: string
  stack?: string
  body?: any
}

export abstract class AppError {
  name: string
  message: string
  stack?: string
  body?: any

  constructor({ name, message, stack, body }: AppErrorPayload) {
    this.name = name
    this.message = message
    this.stack = stack
    this.body = body
  }
}
