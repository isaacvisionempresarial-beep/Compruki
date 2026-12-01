"use client";

import { useState } from "react";
import type { StoreOrder } from "@/lib/store-order";
import type { OrderableProduct } from "@/server/catalog-store";

export function useOrderPanelLinesAddState(order: StoreOrder, products: OrderableProduct[]) {
  const [sku, setSku] = useState("");
  const [variant, setVariant] = useState("");
  const [quantity, setQuantity] = useState("1");
  const chosen = products.find((product) => product.sku === sku);
  const nextVariant = chosen && chosen.variants.length > 0 ? variant.trim() : "";
  const needsChoice = Boolean(chosen && chosen.variants.length > 0 && !nextVariant);
  const qty = Number(quantity);
  const quantityReady = Number.isInteger(qty) && qty >= 1 && qty <= 5;
  const alreadyOnOrder = Boolean(
    chosen && order.lines.some((line) => line.sku === chosen.sku && (line.variant ?? "") === nextVariant),
  );
  const canAdd = Boolean(sku) && !needsChoice && quantityReady && !alreadyOnOrder;
  const preview = canAdd && chosen ? order.total + chosen.price * qty : null;

  return {
    sku,
    setSku,
    variant,
    setVariant,
    quantity,
    setQuantity,
    chosen,
    nextVariant,
    quantityReady,
    alreadyOnOrder,
    canAdd,
    preview,
  };
}