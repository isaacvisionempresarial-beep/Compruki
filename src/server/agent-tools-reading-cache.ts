import type { AnalystReading } from "@/server/agent-tools-reading-types";

const readingCache = new Map<string, AnalystReading>();

function readingCacheKey(sku?: string) {
  const trimmed = sku?.trim().toUpperCase() ?? "";
  return trimmed || "__all__";
}

export function rememberAnalystReading(reading: AnalystReading) {
  readingCache.set(readingCacheKey(reading.focusSku), reading);
}

export function getAnalystReadingPreview(sku?: string): AnalystReading | null {
  return readingCache.get(readingCacheKey(sku)) ?? null;
}

/** Solo tests. */
export function clearAnalystReadingCache() {
  readingCache.clear();
}