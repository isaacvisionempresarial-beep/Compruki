import { ProductEditorPricingFields } from "@/components/panel/product-editor-pricing-fields";
import { ProductEditorProductFields } from "@/components/panel/product-editor-product-fields";
import { ProductEditorSupplierFields } from "@/components/panel/product-editor-supplier-fields";
import { ProductEditorUsageField } from "@/components/panel/product-editor-usage-field";
import { ProductEditorIncludesField } from "@/components/panel/product-editor-includes-field";
import type { ProductEditorFormBodyFieldsProps } from "@/components/panel/product-editor-form-body-fields-props";

export function ProductEditorFormBodyFields({
  product,
  form,
  canManageCommerce,
  storedLines,
  costPreview,
}: ProductEditorFormBodyFieldsProps) {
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
        dropiShipGroupId={form.dropiShipGroupId}
        setDropiShipGroupId={form.setDropiShipGroupId}
        dropiShipGroupLabel={form.dropiShipGroupLabel}
        setDropiShipGroupLabel={form.setDropiShipGroupLabel}
        category={form.category}
        setCategory={form.setCategory}
        variantsText={form.variantsText}
        setVariantsText={form.setVariantsText}
        sizeKind={form.sizeKind}
        setSizeKind={form.setSizeKind}
        canManageCommerce={canManageCommerce}
      />
      <ProductEditorSupplierFields
        warehouseCity={form.warehouseCity}
        setWarehouseCity={form.setWarehouseCity}
        supplierContact={form.supplierContact}
        setSupplierContact={form.setSupplierContact}
        stock={form.stock}
        setStock={form.setStock}
      />
      <ProductEditorIncludesField
        includes={form.includes}
        setIncludes={form.setIncludes}
        includesEnabled={form.includesEnabled}
        setIncludesEnabled={form.setIncludesEnabled}
      />
      <ProductEditorUsageField
        usage={form.usage}
        setUsage={form.setUsage}
        usageEnabled={form.usageEnabled}
        setUsageEnabled={form.setUsageEnabled}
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
