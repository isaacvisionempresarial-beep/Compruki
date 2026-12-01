import type { ExplorerProduct } from "@/server/agent-explorer";

const base = { published: true, available: true, externalRef: "", source: "catalogo_local" } as const;

export const products: ExplorerProduct[] = [
  { ...base, sku: "LAM-MES-01", title: "Lámpara", category: "Hogar", price: 80_000, margin: 38_000, variants: [], sizeKind: null },
  { ...base, sku: "FAJ-MOL-02", title: "Faja", category: "Ropa", price: 60_000, margin: 20_000, variants: ["M"], sizeKind: "letra" },
];
