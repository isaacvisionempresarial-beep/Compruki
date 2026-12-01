import type { CatalogProduct } from "@/lib/catalog";
import type { ProductEditorMediaBindings } from "@/components/panel/use-product-editor-media";

export type DeriveProductEditorFormProps = {
  product: CatalogProduct | null;
  media: ProductEditorMediaBindings;
  title: string;
  description: string;
  highlights: string;
  answers: string;
  sku: string;
  externalRef: string;
  category: string;
  variantsText: string;
  sizeKind: string;
  published: boolean;
  unavailable: boolean;
  amounts: { price: string; cost: string; shipping: string; commissions: string };
};