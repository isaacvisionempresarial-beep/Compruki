import type { Dispatch, SetStateAction } from "react";
import type { CatalogProduct } from "@/lib/catalog";
import type { StoredSkuLine } from "@/lib/store-order";

export type ProductEditorPricingFieldsProps = {
  amounts: { price: string; cost: string; shipping: string; commissions: string };
  setAmounts: Dispatch<SetStateAction<{ price: string; cost: string; shipping: string; commissions: string }>>;
  margin: number | null;
  published: boolean;
  setPublished: Dispatch<SetStateAction<boolean>>;
  unavailable: boolean;
  setUnavailable: Dispatch<SetStateAction<boolean>>;
  canManageCommerce: boolean;
  storedLines: StoredSkuLine[];
  product: CatalogProduct | null;
  costPreview: string;
};
