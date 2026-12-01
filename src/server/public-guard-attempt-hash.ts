import { createHash } from "node:crypto";

export function hashRateKey(key: string) {
  return createHash("sha256").update(key.trim().toLowerCase()).digest("hex");
}
