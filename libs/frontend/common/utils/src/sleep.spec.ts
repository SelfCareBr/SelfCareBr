import { sleep } from './sleep'

describe(sleep.name, () => {
  test('deve aguardar tempo esperado no sleep', async () => {
    vi.useFakeTimers()

    const promise = sleep(100)

    vi.advanceTimersByTime(100)

    await expect(promise).resolves.toBeUndefined()
  })
})
