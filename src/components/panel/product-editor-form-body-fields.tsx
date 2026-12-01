import { ProductEditorPricingFields } from "@/components/panel/product-editor-pricing-fields";
import { ProductEditorProductFields } from "@/components/panel/product-editor-product-fields";
import type { ProductEditorFormBodyProps } from "@/components/panel/product-editor-form-body-props";

export function ProductEditorFormBodyFields({
  product,
  form,
  canManageCommerce,
  storedLines,
  costPreview,
}: Pick<
  ProductEditorFormBodyProps,
  "product" | "form" | "canManageCommerce" | "storedLines" | "costPreview"
>) {
  return (
    <>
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
    </>
  );
}
