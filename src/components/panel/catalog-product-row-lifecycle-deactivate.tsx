"use client";

import type { CatalogProduct } from "@/lib/catalog";
import type { ProductLifecycleState } from "@/server/catalog-actions";
import { CatalogRowLifecycleDeactivateButton } from "@/components/panel/catalog-product-row-lifecycle-deactivate-button";

type Props = { product: CatalogProduct; hasOrders: boolean; deactivateState: ProductLifecycleState; deactivateAction: (payload: FormData) => void; deactivatePending: boolean };

export function CatalogRowLifecycleDeactivate({ product, hasOrders, deactivateState, deactivateAction, deactivatePending }: Props) {
  return (
    <form action={deactivateAction} className="contents">
      <input type="hidden" name="id" value={product.id} />
      <CatalogRowLifecycleDeactivateButton error={deactivateState.error} hasOrders={hasOrders} pending={deactivatePending} />
    </form>
  );
}
