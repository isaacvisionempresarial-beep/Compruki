import type { ProductEditorProductFieldsProps } from "@/components/panel/product-editor-product-fields-props";

export function productEditorProductFieldsIdentity(props: ProductEditorProductFieldsProps) {
  return {
    title: props.title,
    setTitle: props.setTitle,
    sku: props.sku,
    setSku: props.setSku,
    externalRef: props.externalRef,
    setExternalRef: props.setExternalRef,
    category: props.category,
    setCategory: props.setCategory,
    variantsText: props.variantsText,
    setVariantsText: props.setVariantsText,
    sizeKind: props.sizeKind,
    setSizeKind: props.setSizeKind,
    canManageCommerce: props.canManageCommerce,
  };
}

export function productEditorProductFieldsCopy(props: ProductEditorProductFieldsProps) {
  return {
    description: props.description,
    setDescription: props.setDescription,
    highlights: props.highlights,
    setHighlights: props.setHighlights,
    answers: props.answers,
    setAnswers: props.setAnswers,
  };
}
