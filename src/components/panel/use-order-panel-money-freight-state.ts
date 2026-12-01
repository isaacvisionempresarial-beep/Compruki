"use client";

import { useActionState, useState } from "react";
import { freightFormFlags } from "@/components/panel/order-panel-money-freight-derived";
import { initialState } from "@/components/panel/order-panel-shared";
import { type StoreOrder } from "@/lib/store-order";
import { saveFreightAction } from "@/server/store-actions";

export function useFreightFormState(order: StoreOrder) {
  const flags = freightFormFlags(order);
  const [shipping, setShipping] = useState(typeof order.actualShipping === "number" ? String(order.actualShipping) : "");
  const [returning, setReturning] = useState(typeof order.returnFreight === "number" ? String(order.returnFreight) : "");
  const [collection, setCollection] = useState(typeof order.collectionCost === "number" ? String(order.collectionCost) : "");
  const freightKey = `${order.actualShipping ?? ""}|${order.returnFreight ?? ""}|${order.collectionCost ?? ""}`;
  const [syncedFreight, setSyncedFreight] = useState(freightKey);
  if (freightKey !== syncedFreight) {
    setSyncedFreight(freightKey);
    setShipping(typeof order.actualShipping === "number" ? String(order.actualShipping) : "");
    setReturning(typeof order.returnFreight === "number" ? String(order.returnFreight) : "");
    setCollection(typeof order.collectionCost === "number" ? String(order.collectionCost) : "");
  }
  const [freightState, freightAction, freightPending] = useActionState(saveFreightAction, initialState);

  return {
    ...flags,
    shipping,
    setShipping,
    returning,
    setReturning,
    collection,
    setCollection,
    freightState,
    freightAction,
    freightPending,
  };
}
