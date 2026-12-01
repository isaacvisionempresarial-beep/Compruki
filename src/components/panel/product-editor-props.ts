import { type CatalogProduct } from "@/lib/catalog";
import { type StoredSkuLine } from "@/lib/store-order";

export type ProductEditorProps = {
  product: CatalogProduct | null;
  formAction: (formData: FormData) => void;
  pending: boolean;
  error: string | null;
  storedLines?: StoredSkuLine[];
  costPreview?: string;
  canManageCommerce?: boolean;
};
