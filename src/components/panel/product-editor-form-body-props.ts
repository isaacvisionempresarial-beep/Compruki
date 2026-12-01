import type { ProductEditorProps } from "@/components/panel/product-editor-props";
import type { useProductEditorForm } from "@/components/panel/use-product-editor-form";
import type { ProductEditorMediaBindings } from "@/components/panel/use-product-editor-media";

type ProductEditorForm = ReturnType<typeof useProductEditorForm>;

export type ProductEditorFormBodyProps = {
  product: ProductEditorProps["product"];
  form: ProductEditorForm;
  media: ProductEditorMediaBindings;
  canManageCommerce: boolean;
  storedLines: ProductEditorProps["storedLines"];
  costPreview: string;
  error: string | null | undefined;
  pending: boolean;
};
