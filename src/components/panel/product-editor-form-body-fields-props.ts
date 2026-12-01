import type { ProductEditorFormBodyProps } from "@/components/panel/product-editor-form-body-props";

export type ProductEditorFormBodyFieldsProps = Pick<
  ProductEditorFormBodyProps,
  "product" | "form" | "canManageCommerce" | "storedLines" | "costPreview"
>;