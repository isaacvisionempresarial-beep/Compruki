import type { ProductEditorFormUnchangedArgs } from "@/components/panel/use-product-editor-form-derived-unchanged-args";

export function productEditorTextFieldsUnchanged({
  product,
  title,
  description,
  highlights,
  answers,
  sku,
  externalRef,
  category,
}: Pick<
  ProductEditorFormUnchangedArgs,
  "product" | "title" | "description" | "highlights" | "answers" | "sku" | "externalRef" | "category"
>) {
  return Boolean(
    product &&
      title === product.title &&
      description === product.description &&
      highlights === product.highlights &&
      answers === product.answers &&
      sku === product.sku &&
      externalRef === product.externalRef &&
      category === product.category,
  );
}
