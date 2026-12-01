import { productEditorTextFieldsUnchanged } from "@/components/panel/use-product-editor-form-derived-unchanged-fields";
import type { ProductEditorFormUnchangedArgs } from "@/components/panel/use-product-editor-form-derived-unchanged-args";

export function productEditorFormUnchanged(args: ProductEditorFormUnchangedArgs) {
  const {
    product,
    media,
    draftVariants,
    draftSizeKind,
    published,
    unavailable,
    price,
    cost,
    shipping,
    commissions,
  } = args;
  const { pendingPreviews, videoPreview, removed, clearVideo } = media;
  return Boolean(
    product &&
      pendingPreviews.length === 0 &&
      !videoPreview &&
      removed.length === 0 &&
      !clearVideo &&
      productEditorTextFieldsUnchanged(args) &&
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
