import type { CatalogProduct } from "@/lib/catalog";
import type { ProductEditorMediaBindings } from "@/components/panel/use-product-editor-media";
import { deriveProductEditorAmounts } from "@/components/panel/use-product-editor-form-derived-amounts";
import { productEditorFormUnchanged } from "@/components/panel/use-product-editor-form-derived-unchanged";

export function deriveProductEditorForm({
  product,
  media,
  title,
  description,
  highlights,
  answers,
  sku,
  externalRef,
  category,
  variantsText,
  sizeKind,
  published,
  unavailable,
  amounts,
}: {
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
}) {
  const derived = deriveProductEditorAmounts(variantsText, sizeKind, amounts, title, sku);
  const unchanged = productEditorFormUnchanged({
    product,
    media,
    title,
    description,
    highlights,
    answers,
    sku,
    externalRef,
    category,
    draftVariants: derived.draftVariants,
    draftSizeKind: derived.draftSizeKind,
    published,
    unavailable,
    price: derived.price,
    cost: derived.cost,
    shipping: derived.shipping,
    commissions: derived.commissions,
  });
  return { margin: derived.margin, canSave: derived.fieldsReady && !unchanged, fieldsReady: derived.fieldsReady };
}
