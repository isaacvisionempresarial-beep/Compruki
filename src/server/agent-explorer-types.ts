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

export {
  rememberExplorerShortlist,
  getExplorerShortlistPreview,
  clearExplorerPreviewCache,
} from "@/server/agent-explorer-preview-cache";