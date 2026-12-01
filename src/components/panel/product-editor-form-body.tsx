import { ProductEditorFormBodyFields } from "@/components/panel/product-editor-form-body-fields";
import type { ProductEditorFormBodyProps } from "@/components/panel/product-editor-form-body-props";
import { ProductEditorHistory } from "@/components/panel/product-editor-history";
import { ProductEditorMediaSection } from "@/components/panel/product-editor-media";
import { ProductEditorSubmit } from "@/components/panel/product-editor-submit";

export function ProductEditorFormBody({
  product,
  form,
  media,
  canManageCommerce,
  storedLines,
  costPreview,
  error,
  pending,
}: ProductEditorFormBodyProps) {
  return (
    <>
      {product ? <input type="hidden" name="id" value={product.id} /> : null}
      {product ? <input type="hidden" name="previousSku" value={product.sku} /> : null}

      <ProductEditorFormBodyFields
        product={product}
        form={form}
        canManageCommerce={canManageCommerce}
        storedLines={storedLines}
        costPreview={costPreview}
      />

      <ProductEditorMediaSection product={product} media={media} />

      {error ? (
        <p role="alert" className="rounded-[10px] bg-danger-tint px-3 py-2 text-sm font-medium text-danger">
          {error}
        </p>
      ) : null}

      {product ? <ProductEditorHistory product={product} /> : null}

      <ProductEditorSubmit pending={pending} canSave={form.canSave} fieldsReady={form.fieldsReady} />
    </>
  );
}
