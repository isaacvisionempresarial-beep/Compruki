"use client";

import { ProductEditorProductFieldsCopy } from "@/components/panel/product-editor-product-fields-copy";
import { ProductEditorProductFieldsIdentity } from "@/components/panel/product-editor-product-fields-identity";
import type { ProductEditorProductFieldsProps } from "@/components/panel/product-editor-product-fields-props";
import {
  productEditorProductFieldsCopy,
  productEditorProductFieldsIdentity,
} from "@/components/panel/product-editor-product-fields-split";

export function ProductEditorProductFields(props: ProductEditorProductFieldsProps) {
  return (
    <div className="elevate-1 rounded-[12px] border border-line bg-card px-3 py-2.5">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Producto</p>
      <ProductEditorProductFieldsIdentity {...productEditorProductFieldsIdentity(props)} />
      <ProductEditorProductFieldsCopy {...productEditorProductFieldsCopy(props)} />
    </div>
  );
}
