import type { CatalogProduct } from "@/lib/catalog"; import type { StoredSkuLine } from "@/lib/store-order";
import type { ProductQuestionRow } from "@/server/product-questions";
export type ProductEditorPageProps = {
  product: CatalogProduct | null;
  relatedOrderCount?: number;
  storedLines?: StoredSkuLine[];
  costPreview?: string;
  canManageCommerce?: boolean;
  openQuestions?: ProductQuestionRow[]; };
