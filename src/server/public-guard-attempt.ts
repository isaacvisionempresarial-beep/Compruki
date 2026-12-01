import { recordAttempt, type AttemptRule } from "@/lib/attempt-budget";
import { hashRateKey } from "@/server/public-guard-attempt-hash";
import { takeSharedPublicAttempt } from "@/server/public-guard-attempt-shared";

export { hashRateKey } from "@/server/public-guard-attempt-hash";
export { takeSharedPublicAttempt } from "@/server/public-guard-attempt-shared";

const books = new Map<string, number[]>();
const MAX_KEYS = 400;

function takeMemoryAttempt(bucket: string, key: string, rule: AttemptRule, now: number) {
  const id = `${bucket}\n${key}`;
  const result = recordAttempt(books.get(id) ?? [], now, rule);
  books.set(id, result.stamps);
  if (books.size > MAX_KEYS) {
    for (const [entry, stamps] of books) {
      const fresh = stamps.filter((at) => now - at >= 0 && now - at < 60 * 60 * 1000);
      if (fresh.length === 0) books.delete(entry);
      else books.set(entry, fresh);
    }
  }
  return result.allowed;
}

export async function takePublicAttempt(bucket: string, key: string, rule: AttemptRule, now = Date.now()) {
  const shared = await takeSharedPublicAttempt(bucket, key, rule);
  if (shared !== null) return shared;
  return takeMemoryAttempt(bucket, key, rule, now);
}

/** Solo tests. */
export function clearPublicAttemptBooks() {
  books.clear();
}
