import type { ExplorerProduct } from "@/server/agent-explorer";

export const products: ExplorerProduct[] = [
  {
    sku: "LAM-MES-01",
    title: "Lámpara",
    category: "Hogar",
    price: 80_000,
    margin: 38_000,
    published: true,
    available: true,
    variants: [],
    sizeKind: null,
    externalRef: "",
    source: "catalogo_local",
  },
  {
    sku: "FAJ-MOL-02",
    title: "Faja",
    category: "Ropa",
    price: 60_000,
    margin: 20_000,
    published: true,
    available: true,
    variants: ["M"],
    sizeKind: "letra",
    externalRef: "",
    source: "catalogo_local",
  },
];

