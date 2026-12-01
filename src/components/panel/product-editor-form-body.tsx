import { ProductEditorHistory } from "@/components/panel/product-editor-history";
import { ProductEditorMediaSection } from "@/components/panel/product-editor-media";
import { ProductEditorPricingFields } from "@/components/panel/product-editor-pricing-fields";
import { ProductEditorProductFields } from "@/components/panel/product-editor-product-fields";
import type { ProductEditorProps } from "@/components/panel/product-editor-props";
import { ProductEditorSubmit } from "@/components/panel/product-editor-submit";
import type { useProductEditorForm } from "@/components/panel/use-product-editor-form";
import type { ProductEditorMediaBindings } from "@/components/panel/use-product-editor-media";

type ProductEditorForm = ReturnType<typeof useProductEditorForm>;

export function ProductEditorFormBody({
  product,
  form,
  media,
  canManageCommerce,
  storedLines,
  costPreview,
  error,
  pending,
}: {
  product: ProductEditorProps["product"];
  form: ProductEditorForm;
  media: ProductEditorMediaBindings;
  canManageCommerce: boolean;
  storedLines: ProductEditorProps["storedLines"];
  costPreview: string;
  error: string | null | undefined;
  pending: boolean;
}) {
  return (
    <>
      {product ? <input type="hidden" name="id" value={product.id} /> : null}
      {product ? <input type="hidden" name="previousSku" value={product.sku} /> : null}

      <ProductEditorProductFields
        title={form.title}
        setTitle={form.setTitle}
        description={form.description}
        setDescription={form.setDescription}
        highlights={form.highlights}
        setHighlights={form.setHighlights}
        answers={form.answers}
        setAnswers={form.setAnswers}
        sku={form.sku}
        setSku={form.setSku}
        externalRef={form.externalRef}
        setExternalRef={form.setExternalRef}
        category={form.category}
        setCategory={form.setCategory}
        variantsText={form.variantsText}
        setVariantsText={form.setVariantsText}
        sizeKind={form.sizeKind}
        setSizeKind={form.setSizeKind}
        canManageCommerce={canManageCommerce}
      />

      <ProductEditorPricingFields
        amounts={form.amounts}
        setAmounts={form.setAmounts}
        margin={form.margin}
        published={form.published}
        setPublished={form.setPublished}
        unavailable={form.unavailable}
        setUnavailable={form.setUnavailable}
        canManageCommerce={canManageCommerce}
        storedLines={storedLines ?? []}
        product={product}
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
