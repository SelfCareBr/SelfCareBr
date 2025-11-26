import { JobQueue } from '../domain'

export type AddJobInput = {
  queue: JobQueue
  data: any
  priority: number
}

export interface QueueProviderInterface {
  getQueues(): any[]
  getConnection(): any
  addJob(input: AddJobInput): Promise<void>
}
