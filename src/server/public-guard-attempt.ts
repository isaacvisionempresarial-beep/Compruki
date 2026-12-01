import type { AttemptRule } from "@/lib/attempt-budget";
import { takeMemoryAttempt } from "@/server/public-guard-attempt-memory";
import { takeSharedPublicAttempt } from "@/server/public-guard-attempt-shared";

export { hashRateKey } from "@/server/public-guard-attempt-hash";
export { takeSharedPublicAttempt } from "@/server/public-guard-attempt-shared";
export { clearPublicAttemptBooks } from "@/server/public-guard-attempt-memory";

export async function takePublicAttempt(bucket: string, key: string, rule: AttemptRule, now = Date.now()) {
  const shared = await takeSharedPublicAttempt(bucket, key, rule);
  if (shared !== null) return shared;
  return takeMemoryAttempt(bucket, key, rule, now);
}
