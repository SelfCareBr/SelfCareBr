import { appConfig, appConfigTypes } from '@backend/shared/config'
import { QueueProviderInterface } from '@backend/shared/contracts'

import { BullmqProvider } from './implementations/bullmq.provider'
import { FakeQueueProvider } from './implementations/fake-queue.provider'

export function makeQueueProvider(): QueueProviderInterface {
  if (process.env.MY_ENV === 'test' || appConfig.node.env === appConfigTypes.node.TEST) {
    return new FakeQueueProvider()
  } else {
    return new BullmqProvider()
  }
}
