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

export type CatalogListSectionProps = {
  products: CatalogProduct[];
  searched: CatalogProduct[];
  visible: CatalogProduct[];
  filter: CatalogFilterId;
  setFilter: (next: CatalogFilterId) => void;
  rowDrift: Map<string, CatalogListRowDrift>;
  openQuestionCounts: Record<string, number>;
  query: string;
  canManageCommerce: boolean;
  driftText: string;
  skusInOrders: Set<string>;
  holds: Map<string, { orders: number; kind: "talla" | "tamano" }>;
};
