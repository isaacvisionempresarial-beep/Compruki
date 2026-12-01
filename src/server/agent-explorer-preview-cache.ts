import type { ExplorerShortlist } from "@/server/agent-explorer-types";

const previewCache = new Map<string, ExplorerShortlist>();

function cacheKey(query: string, category: string) {
  return `${query.trim().toLocaleLowerCase("es")}::${category.trim().toLocaleLowerCase("es")}`;
}

export function rememberExplorerShortlist(shortlist: ExplorerShortlist) {
  previewCache.set(cacheKey(shortlist.query, shortlist.category), shortlist);
}

export function getExplorerShortlistPreview(query = "", category = ""): ExplorerShortlist | null {
  return previewCache.get(cacheKey(query, category)) ?? null;
}

/** Solo tests. */
export function clearExplorerPreviewCache() {
  previewCache.clear();
}
