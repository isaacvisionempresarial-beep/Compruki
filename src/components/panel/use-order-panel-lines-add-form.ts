"use client";

import { useActionState } from "react";
import type { StoreOrder } from "@/lib/store-order";
import type { OrderableProduct } from "@/server/catalog-store";
import { addOrderLineAction } from "@/server/store-actions";
import { initialState } from "@/components/panel/order-panel-shared";
import { useOrderPanelLinesAddState } from "@/components/panel/use-order-panel-lines-add-state";

export function useOrderPanelLinesAddForm(order: StoreOrder, products: OrderableProduct[]) {
  const [addState, addAction, addPending] = useActionState(addOrderLineAction, initialState);
  const state = useOrderPanelLinesAddState(order, products);
  return { ...state, addState, addAction, addPending };
}
