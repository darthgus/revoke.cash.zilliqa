import type { Filter, Log } from 'lib/utils/events';
import type { EventGetter } from './EventGetter';

export class HyperSyncEventGetter implements EventGetter {
  async getLatestBlock(_chainId: number): Promise<number> {
    throw new Error('HyperSync is not supported');
  }

  async getEvents(_chainId: number, _filter: Filter): Promise<Log[]> {
    throw new Error('HyperSync is not supported');
  }
}
