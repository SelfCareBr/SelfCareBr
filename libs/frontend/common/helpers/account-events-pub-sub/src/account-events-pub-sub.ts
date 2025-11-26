export type AccountEvent = 'sessionExpired'

export class AccountEventsPubSub {
  private static instance: AccountEventsPubSub | null = null
  private readonly channels: Record<AccountEvent, (() => void) | null> = {
    sessionExpired: null,
  }

  static getInstance = () => {
    if (this.instance === null) {
      this.instance = new AccountEventsPubSub()
    }
    return this.instance
  }

  public emit = (event: AccountEvent) => {
    const callback = this.channels[event]

    if (callback === null) return

    callback()
  }

  public onSessionExpired = (callback: () => void) => {
    this.channels.sessionExpired = callback
  }
}
