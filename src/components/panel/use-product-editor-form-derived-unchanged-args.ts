import type { CatalogProduct } from "@/lib/catalog";
import type { ProductEditorMediaBindings } from "@/components/panel/use-product-editor-media";

export type ProductEditorFormUnchangedArgs = {
  product: CatalogProduct | null;
  media: ProductEditorMediaBindings;
  title: string;
  description: string;
  highlights: string;
  answers: string;
  sku: string;
  externalRef: string;
  category: string;
  draftVariants: string[];
  draftSizeKind: string;
  published: boolean;
  unavailable: boolean;
  price: number | null;
  cost: number | null;
  shipping: number | null;
  commissions: number | null;
};
