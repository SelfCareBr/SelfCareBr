import { appConfig } from '@backend/shared/config'
import { AddJobInput, JobQueue, QueueProviderInterface } from '@backend/shared/contracts'
import { RedisConnection } from '@backend/shared/database'
import { Queue, QueueOptions } from 'bullmq'
import crypto from 'crypto'
import events from 'events'

const MAXIMUM_TIME_IN_SECONDS_FOR_JOB_TO_BE_KEPT_TO_REMOVE_ON_COMPLETE = 3600
const MAXIMUM_TIME_IN_SECONDS_FOR_JOB_TO_BE_KEPT_TO_REMOVE_ON_FAIL = 15 * 24 * 3600
const MAXIMUM_COUNT_OF_JOBS_TO_BE_KEPT = 1000

events.defaultMaxListeners = 0

const defaultJobOptions = {
  removeOnComplete: {
    age: MAXIMUM_TIME_IN_SECONDS_FOR_JOB_TO_BE_KEPT_TO_REMOVE_ON_COMPLETE,
    count: MAXIMUM_COUNT_OF_JOBS_TO_BE_KEPT,
  },
  removeOnFail: {
    age: MAXIMUM_TIME_IN_SECONDS_FOR_JOB_TO_BE_KEPT_TO_REMOVE_ON_FAIL,
  },
  attempts: 3,
  backoff: {
    type: 'exponential',
    delay: 5000,
  },
}

const queueOptionsMap: Record<JobQueue, QueueOptions['defaultJobOptions']> = {
  [JobQueue.Message]: {},
  [JobQueue.WalletTransaction]: {},
}

export class BullmqProvider implements QueueProviderInterface {
  private queues: Queue[] = []
  private redisQueueConnection: RedisConnection

  constructor() {
    this.redisQueueConnection = new RedisConnection({
      ...appConfig.queue.redis,
      type: 'QUEUE',
    })

    this.queues = Object.values(JobQueue).map((queue) => {
      return new Queue(queue, {
        connection: this.redisQueueConnection.getQueueClient(),
        defaultJobOptions: {
          ...defaultJobOptions,
          ...queueOptionsMap[queue],
        },
      })
    })
  }

  getConnection() {
    return this.redisQueueConnection.getQueueClient()
  }

  getQueues() {
    return this.queues
  }

  async addJob({ queue: queueName, data, priority }: AddJobInput) {
    const queue = this.queues.find((queue) => queue.name === queueName)
    const jobId = crypto.randomUUID()
    if (queue) await queue.add(queueName, data, { jobId, priority })
  }
}
