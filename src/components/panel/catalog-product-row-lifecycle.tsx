"use client";

import { useActionState } from "react";
import { CatalogRowLifecycleDeactivate } from "@/components/panel/catalog-product-row-lifecycle-deactivate";
import { CatalogRowLifecycleDelete } from "@/components/panel/catalog-product-row-lifecycle-delete";
import { CatalogRowLifecycleInactive } from "@/components/panel/catalog-product-row-lifecycle-inactive";
import type { CatalogRowLifecycleProps } from "@/components/panel/catalog-product-row-lifecycle-props";
import {
  deactivateProductAction,
  type ProductLifecycleState,
} from "@/server/catalog-actions";

const lifecycleInitial: ProductLifecycleState = { error: null, message: null };

export function CatalogRowLifecycle({ product, hasOrders, canManageCommerce }: CatalogRowLifecycleProps) {
  const [deactivateState, deactivateAction, deactivatePending] = useActionState(
    deactivateProductAction,
    lifecycleInitial,
  );

  if (!canManageCommerce) {
    if (!product.available) {
      return <CatalogRowLifecycleInactive message={deactivateState.message} />;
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
    return <CatalogRowLifecycleInactive message={deactivateState.message} />;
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