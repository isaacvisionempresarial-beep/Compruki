"use client";

import { useActionState } from "react";
import { applyCatalogCostAction } from "@/server/store-actions";
import { initialState } from "@/components/panel/order-panel-shared";
import { catalogCostFormDerived } from "@/components/panel/order-panel-money-catalog-derived";
import type { CatalogCostFormProps } from "@/components/panel/order-panel-money-catalog-props";

export function useCatalogCostForm({ order, guides }: Pick<CatalogCostFormProps, "order" | "guides">) {
  const [costState, costAction, costPending] = useActionState(applyCatalogCostAction, initialState);
  return { costState, costAction, costPending, derived: catalogCostFormDerived(order, guides) };
}
