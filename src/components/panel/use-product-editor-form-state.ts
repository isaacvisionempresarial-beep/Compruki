import { useState } from "react";
import type { CatalogProduct } from "@/lib/catalog";

export function useProductEditorFormFields(product: CatalogProduct | null) {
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
  };
}
