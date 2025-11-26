/* eslint-disable @typescript-eslint/no-explicit-any */
export interface TransactionScope {
  run(fn: () => Promise<any>): Promise<any>
}
