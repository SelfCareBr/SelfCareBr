import { AddJobInput, QueueProviderInterface } from '@backend/shared/contracts'

export class FakeQueueProvider implements QueueProviderInterface {
  public jobs: AddJobInput[] = []

  getQueues() {
    return []
  }

  getConnection() {
    // Método não implementado de forma intencional
  }

  async addJob(input: AddJobInput) {
    this.jobs.push(input)
  }

  startMessageWorker() {
    // Método não implementado de forma intencional
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
}
