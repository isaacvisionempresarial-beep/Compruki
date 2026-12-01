import { useState } from "react";
import type { CatalogProduct } from "@/lib/catalog";
import type { ProductEditorMediaBindings } from "@/components/panel/use-product-editor-media";
import { deriveProductEditorForm } from "@/components/panel/use-product-editor-form-derived";

export function useProductEditorForm(product: CatalogProduct | null, media: ProductEditorMediaBindings) {
  const [title, setTitle] = useState(product?.title ?? "");
  const [description, setDescription] = useState(product?.description ?? "");
  const [highlights, setHighlights] = useState(product?.highlights ?? "");
  const [answers, setAnswers] = useState(product?.answers ?? "");
  const [sku, setSku] = useState(product?.sku ?? "");
  const [externalRef, setExternalRef] = useState(product?.externalRef ?? "");
  const [category, setCategory] = useState(product?.category ?? "");
  const [variantsText, setVariantsText] = useState(product?.variants.join("\n") ?? "");
  const [sizeKind, setSizeKind] = useState(product?.sizeKind ?? "");
  const [published, setPublished] = useState(product?.published ?? false);
  const [unavailable, setUnavailable] = useState(product ? !product.available : false);
  const [amounts, setAmounts] = useState({
    price: product?.price.toString() ?? "",
    cost: product?.cost.toString() ?? "",
    shipping: product?.shipping.toString() ?? "",
    commissions: product?.commissions.toString() ?? "",
  });

  const { margin, canSave, fieldsReady } = deriveProductEditorForm({
    product,
    media,
    title,
    description,
    highlights,
    answers,
    sku,
    externalRef,
    category,
    variantsText,
    sizeKind,
    published,
    unavailable,
    amounts,
  });

  return {
    title,
    setTitle,
    description,
    setDescription,
    highlights,
    setHighlights,
    answers,
    setAnswers,
    sku,
    setSku,
    externalRef,
    setExternalRef,
    category,
    setCategory,
    variantsText,
    setVariantsText,
    sizeKind,
    setSizeKind,
    published,
    setPublished,
    unavailable,
    setUnavailable,
    amounts,
    setAmounts,
    margin,
    canSave,
    fieldsReady,
  };
}
