import 'dotenv/config'

import { makeWalletTransactionJob } from '@backend/modules'
import { QueueProviderInterface } from '@backend/shared/contracts'
import { makeQueueProvider } from '@backend/shared/providers'
import { Worker } from 'bullmq'

function startWalletTransactionWorker(queueProvider: QueueProviderInterface) {
  const walletTransactionJob = makeWalletTransactionJob()
  const walletWorker = new Worker(
    walletTransactionJob.queueName,
    walletTransactionJob.handle.bind(walletTransactionJob),
    {
      connection: queueProvider.getConnection(),
      concurrency: 1,
    }
  )

  return walletWorker
}

async function shutdown() {
  await worker.close()
  process.exit(0)
}

const queueProvider = makeQueueProvider()
const worker = startWalletTransactionWorker(queueProvider)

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
