/**
 * Very simple in-memory deduplication store.
 *
 * In production you probably want a shared store (Redis, DB, KV, etc.).
 * For now this is good enough for a single Motia worker instance.
 */

const seenMessageIds = new Set<number>();

export function hasSeenMessage(id: number): boolean {
  return seenMessageIds.has(id);
}

export function markMessageSeen(id: number): void {
  seenMessageIds.add(id);
}


