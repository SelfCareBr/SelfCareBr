export type ConsumeInput = {
  key: string
}

export type ResetInput = {
  key: string
}

export interface RateLimiterProviderInterface {
  isBlocked(input: ConsumeInput): Promise<boolean>
  reset(input: ResetInput): Promise<void>
}
