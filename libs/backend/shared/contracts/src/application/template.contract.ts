export abstract class Template {
  body: string
  subject: string

  constructor(body: string, subject: string) {
    this.body = body
    this.subject = subject
  }
}
