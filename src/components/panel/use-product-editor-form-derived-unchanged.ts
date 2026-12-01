import type { ProductEditorFormUnchangedArgs } from "@/components/panel/use-product-editor-form-derived-unchanged-args";

export function productEditorFormUnchanged({
  product,
  media,
  title,
  description,
  highlights,
  answers,
  sku,
  externalRef,
  category,
  draftVariants,
  draftSizeKind,
  published,
  unavailable,
  price,
  cost,
  shipping,
  commissions,
}: ProductEditorFormUnchangedArgs) {
  const { pendingPreviews, videoPreview, removed, clearVideo } = media;
  return Boolean(
    product &&
      pendingPreviews.length === 0 &&
      !videoPreview &&
      removed.length === 0 &&
      !clearVideo &&
      title === product.title &&
      description === product.description &&
      highlights === product.highlights &&
      answers === product.answers &&
      sku === product.sku &&
      externalRef === product.externalRef &&
      category === product.category &&
      draftVariants.length === product.variants.length &&
      draftVariants.every((name, index) => name === product.variants[index]) &&
      draftSizeKind === (product.sizeKind ?? "") &&
      published === product.published &&
      unavailable === !product.available &&
      price === product.price &&
      cost === product.cost &&
      shipping === product.shipping &&
      commissions === product.commissions,
  );
}
