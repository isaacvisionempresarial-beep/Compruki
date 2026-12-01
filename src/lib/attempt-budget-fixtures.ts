import { expect } from "vitest";
import { recordAttempt } from "@/lib/attempt-budget";
import type { LOOKUP_PHONE_RULE } from "@/lib/public-limits";

export function fill(rule: typeof LOOKUP_PHONE_RULE, start: number, step: number) {
  let stamps: number[] = [];
  for (let index = 0; index < rule.limit; index += 1) {
    const result = recordAttempt(stamps, start + index * step, rule);
    expect(result.allowed).toBe(true);
    stamps = result.stamps;
  }
  return stamps;
}
