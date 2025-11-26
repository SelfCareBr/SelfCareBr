import { AddJobInput, QueueProviderInterface } from '@backend/shared/contracts'

export class FakeQueueProvider implements QueueProviderInterface {
  getQueues() {
    return []
  }

  getConnection() {
    // Método não implementado de forma intencional
  }

  async addJob(_input: AddJobInput) {
    // Método não implementado de forma intencional
  }

  startMessageWorker() {
    // Método não implementado de forma intencional
  }

  startStripeWebhookWorker() {
    // Método não implementado de forma intencional
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
}
