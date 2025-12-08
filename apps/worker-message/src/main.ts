import 'dotenv/config'

import { QueueProviderInterface } from '@backend/shared/contracts'
import { MessageJob } from '@backend/shared/jobs'
import {
  makeMailProvider,
  makeQueueProvider,
  makeSmsProvider,
  makeTemplateProvider,
} from '@backend/shared/providers'
import { Worker } from 'bullmq'

function startMessageWorker(queueProvider: QueueProviderInterface) {
  const messageJob = MessageJob.create({
    mailProvider: makeMailProvider(),
    smsProvider: makeSmsProvider(),
    templateProvider: makeTemplateProvider(),
  })
  const messageWorker = new Worker(messageJob.queueName, messageJob.handle.bind(messageJob), {
    connection: queueProvider.getConnection(),
    concurrency: 100,
    limiter: {
      max: 400,
      duration: 1000,
    },
  })

  return messageWorker
}

async function shutdown() {
  await worker.close()
  process.exit(0)
}

const queueProvider = makeQueueProvider()
const worker = startMessageWorker(queueProvider)

worker.on('completed', (job) => {
  if (!job) return
  // eslint-disable-next-line no-console
  console.log(`${job.id + ' ' + job.name} has completed!`)
})

worker.on('failed', (job, err) => {
  if (!job) return
  // eslint-disable-next-line no-console
  console.log(`${job.id + ' ' + job.name} has failed with ${err.message}. ${err.stack}`)
})

process.on('SIGTERM', shutdown)
process.on('SIGINT', shutdown)
