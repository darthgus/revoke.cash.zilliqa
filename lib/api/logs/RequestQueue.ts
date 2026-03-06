import type { RateLimit } from 'lib/interfaces';
import PQueue from 'p-queue';

export class RequestQueue {
  pQueue: PQueue;

  constructor(
    public identifier: string,
    public rateLimit: RateLimit,
  ) {
    this.pQueue = new PQueue(rateLimit);
  }

  async add<T>(fn: () => Promise<T>): Promise<T> {
    return this.pQueue.add(fn);
  }
}
