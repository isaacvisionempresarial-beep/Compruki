import type { CatalogProduct } from "@/lib/catalog";

export type CatalogProductRowProps = {
  product: CatalogProduct;
  hasOrders: boolean;
  hold: { orders: number; kind: "talla" | "tamano" } | null;
  drift: {
    note: string;
    plan: string;
    preview: string;
    outside: string;
    numbers: string[];
    pending: string[];
    cancel: string[];
    incidence: string[];
    returned: string[];
  } | null;
  openQuestionCount: number;
  canManageCommerce: boolean;
};
