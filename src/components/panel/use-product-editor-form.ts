import type { CatalogProduct } from "@/lib/catalog";
import type { ProductEditorMediaBindings } from "@/components/panel/use-product-editor-media";
import { deriveProductEditorForm } from "@/components/panel/use-product-editor-form-derived";
import { useProductEditorFormFields } from "@/components/panel/use-product-editor-form-state";

export function useProductEditorForm(product: CatalogProduct | null, media: ProductEditorMediaBindings) {
  const fields = useProductEditorFormFields(product);
  const { margin, canSave, fieldsReady } = deriveProductEditorForm({
    product,
    media,
    ...fields,
  });
  return { ...fields, margin, canSave, fieldsReady };
}
