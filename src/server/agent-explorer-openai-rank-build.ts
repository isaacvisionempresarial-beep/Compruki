import { buildLocalExplorerBullets } from "@/server/agent-explorer-local";
import type { ExplorerProduct, ExplorerShortlist } from "@/server/agent-explorer-types";
import { rememberExplorerShortlist } from "@/server/agent-explorer-types";

export function buildRankedExplorerShortlist(
  local: ExplorerShortlist,
  parsed: { skus: string[]; bullets: string[] },
  costEstimateCop: number,
): ExplorerShortlist {
  const bySku = new Map(local.results.map((row) => [row.sku, row]));
  const ranked: ExplorerProduct[] = [];
  for (const sku of parsed.skus) {
    const row = bySku.get(sku);
    if (row) {
      ranked.push(row);
      bySku.delete(sku);
    }
  }
  for (const row of local.results) {
    if (bySku.has(row.sku)) ranked.push(row);
  }

  const shortlist: ExplorerShortlist = {
    ...local,
    results: ranked,
    via: "openai",
    costEstimateCop,
    bullets:
      parsed.bullets.length > 0
        ? parsed.bullets
        : buildLocalExplorerBullets(ranked, local.query, local.category),
  };
  rememberExplorerShortlist(shortlist);
  return shortlist;
}
