import { deriveProductEditorAmounts } from "@/components/panel/use-product-editor-form-derived-amounts";
import type { DeriveProductEditorFormProps } from "@/components/panel/use-product-editor-form-derived-props";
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
}: DeriveProductEditorFormProps) {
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