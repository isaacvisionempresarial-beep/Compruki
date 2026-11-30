export type ExplorerProduct = {
  sku: string;
  title: string;
  category: string;
  price: number;
  margin: number;
  published: boolean;
  available: boolean;
  variants: string[];
  sizeKind: string | null;
  externalRef: string;
  source: "catalogo_local";
};

export type ExplorerVia = "local" | "openai";

export type ExplorerShortlist = {
  query: string;
  category: string;
  sourceLabel: string;
  dropiLive: false;
  categories: string[];
  results: ExplorerProduct[];
  via: ExplorerVia;
  costEstimateCop: number;
  bullets: string[];
};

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