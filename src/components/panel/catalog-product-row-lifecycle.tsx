"use client";

import { useActionState, useState } from "react";
import { CatalogRowLifecycleDeactivate } from "@/components/panel/catalog-product-row-lifecycle-deactivate";
import { CatalogRowLifecycleDelete } from "@/components/panel/catalog-product-row-lifecycle-delete";
import type { CatalogProduct } from "@/lib/catalog";
import {
  deactivateProductAction,
  type ProductLifecycleState,
} from "@/server/catalog-actions";

const lifecycleInitial: ProductLifecycleState = { error: null, message: null };

export function CatalogRowLifecycle({
  product,
  hasOrders,
  canManageCommerce,
}: {
  product: CatalogProduct;
  hasOrders: boolean;
  canManageCommerce: boolean;
}) {
  const [deactivateState, deactivateAction, deactivatePending] = useActionState(
    deactivateProductAction,
    lifecycleInitial,
  );

  if (!canManageCommerce) {
    if (!product.available) {
      return <span className="text-xs font-semibold text-muted">{deactivateState.message ?? "Inactivo"}</span>;
    }
    return (
      <CatalogRowLifecycleDeactivate
        product={product}
        hasOrders={hasOrders}
        deactivateState={deactivateState}
        deactivateAction={deactivateAction}
        deactivatePending={deactivatePending}
      />
    );
  }

  if (!hasOrders) {
    return <CatalogRowLifecycleDelete product={product} />;
  }

  if (!product.available) {
    return <span className="text-xs font-semibold text-muted">{deactivateState.message ?? "Inactivo"}</span>;
  }

  return (
    <CatalogRowLifecycleDeactivate
      product={product}
      hasOrders={hasOrders}
      deactivateState={deactivateState}
      deactivateAction={deactivateAction}
      deactivatePending={deactivatePending}
    />
  );
}