import {
  RateLimiterProviderInterface,
  ConsumeInput,
  ResetInput,
} from '../rate-limiter-provider.interface'

export class FakeRateLimiterProvider implements RateLimiterProviderInterface {
  async isBlocked(_input: ConsumeInput): Promise<boolean> {
    return false
  }

  async reset(_input: ResetInput): Promise<void> {
    // Método não implementado de forma intencional
  }
}
