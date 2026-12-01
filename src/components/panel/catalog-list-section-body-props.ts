import type { CatalogProduct } from "@/lib/catalog";
import type { CatalogFilterId } from "@/components/panel/catalog-screen-shared";

export type CatalogListRowDrift = {
  note: string;
  plan: string;
  preview: string;
  outside: string;
  numbers: string[];
  pending: string[];
  cancel: string[];
  incidence: string[];
  returned: string[];
};

export type CatalogListSectionBodyProps = {
  products: CatalogProduct[];
  searched: CatalogProduct[];
  visible: CatalogProduct[];
  filter: CatalogFilterId;
  query: string;
  canManageCommerce: boolean;
  skusInOrders: Set<string>;
  holds: Map<string, { orders: number; kind: "talla" | "tamano" }>;
  rowDrift: Map<string, CatalogListRowDrift>;
  openQuestionCounts: Record<string, number>;
};
