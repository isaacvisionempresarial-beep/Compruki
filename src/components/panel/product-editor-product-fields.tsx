"use client";

import type { Dispatch, SetStateAction } from "react";
import { ProductEditorProductFieldsCopy } from "@/components/panel/product-editor-product-fields-copy";
import { ProductEditorProductFieldsIdentity } from "@/components/panel/product-editor-product-fields-identity";

export function ProductEditorProductFields({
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
  canManageCommerce,
}: {
  title: string;
  setTitle: Dispatch<SetStateAction<string>>;
  description: string;
  setDescription: Dispatch<SetStateAction<string>>;
  highlights: string;
  setHighlights: Dispatch<SetStateAction<string>>;
  answers: string;
  setAnswers: Dispatch<SetStateAction<string>>;
  sku: string;
  setSku: Dispatch<SetStateAction<string>>;
  externalRef: string;
  setExternalRef: Dispatch<SetStateAction<string>>;
  category: string;
  setCategory: Dispatch<SetStateAction<string>>;
  variantsText: string;
  setVariantsText: Dispatch<SetStateAction<string>>;
  sizeKind: string;
  setSizeKind: Dispatch<SetStateAction<string>>;
  canManageCommerce: boolean;
}) {
  return (
    <div className="elevate-1 rounded-[12px] border border-line bg-card px-3 py-2.5">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Producto</p>
      <ProductEditorProductFieldsIdentity
        title={title}
        setTitle={setTitle}
        sku={sku}
        setSku={setSku}
        externalRef={externalRef}
        setExternalRef={setExternalRef}
        category={category}
        setCategory={setCategory}
        variantsText={variantsText}
        setVariantsText={setVariantsText}
        sizeKind={sizeKind}
        setSizeKind={setSizeKind}
        canManageCommerce={canManageCommerce}
      />
      <ProductEditorProductFieldsCopy
        description={description}
        setDescription={setDescription}
        highlights={highlights}
        setHighlights={setHighlights}
        answers={answers}
        setAnswers={setAnswers}
      />
    </div>
  );
}