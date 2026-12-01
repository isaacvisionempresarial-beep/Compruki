import type { ExplorerProduct } from "@/server/agent-explorer-types";

function scrubExplorerText(text: string) {
  return text
    .replace(/\bDropi\b/gi, "")
    .replace(/\bOpenAI\b/gi, "")
    .replace(/\s+/g, " ")
    .trim();
}

/** Interpreta ranking + bullets de OpenAI sobre shortlist local. */
export function parseOpenAIExplorerPlan(
  raw: string,
  candidates: ExplorerProduct[],
): { skus: string[]; bullets: string[] } | null {
  try {
    const data = JSON.parse(raw) as { skus?: unknown; bullets?: unknown };
    const allowed = new Set(candidates.map((item) => item.sku));
    const skus = Array.isArray(data.skus)
      ? data.skus
          .map((item) => (typeof item === "string" ? item.trim().toUpperCase() : ""))
          .filter((sku) => allowed.has(sku))
      : [];
    const bullets = Array.isArray(data.bullets)
      ? data.bullets
          .map((item) => (typeof item === "string" ? scrubExplorerText(item).slice(0, 220) : ""))
          .filter(Boolean)
          .slice(0, 3)
      : [];
    if (skus.length === 0 && bullets.length === 0) return null;
    return { skus, bullets };
  } catch {
    return null;
  }
}