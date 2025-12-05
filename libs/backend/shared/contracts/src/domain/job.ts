export enum JobQueue {
  Message = 'Message',
  WalletTransaction = 'WalletTransaction',
}

export abstract class Job {
  public readonly queueName: JobQueue

  protected constructor(queueName: JobQueue) {
    this.queueName = queueName
  }

  abstract handle({ data }: any): Promise<void>
}
