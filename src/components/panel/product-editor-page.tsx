"use client";

import { ProductEditorPageBlocked } from "@/components/panel/product-editor-page-blocked";
import { ProductEditorPageView } from "@/components/panel/product-editor-page-view";
import { useProductEditorPageSave } from "@/components/panel/use-product-editor-page-save";
import type { ProductEditorPageProps } from "@/components/panel/product-editor-page-props";

export function ProductEditorPage({ product, canManageCommerce = false, ...rest }: ProductEditorPageProps) {
  const [state, formAction, pending] = useProductEditorPageSave();
  if (!product && !canManageCommerce) return <ProductEditorPageBlocked />;

  return <ProductEditorPageView product={product} canManageCommerce={canManageCommerce} {...rest} state={state} formAction={formAction} pending={pending} />;
}
