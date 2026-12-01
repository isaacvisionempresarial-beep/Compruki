"use client";

import { useActionState, useState } from "react";
import { freightFormFlags } from "@/components/panel/order-panel-money-freight-derived";
import { initialState } from "@/components/panel/order-panel-shared";
import { type StoreOrder } from "@/lib/store-order";
import { saveFreightAction } from "@/server/store-actions";

const field = (value: number | undefined | null) => (typeof value === "number" ? String(value) : "");

export function useFreightFormState(order: StoreOrder) {
  const flags = freightFormFlags(order);
  const [shipping, setShipping] = useState(field(order.actualShipping));
  const [returning, setReturning] = useState(field(order.returnFreight));
  const [collection, setCollection] = useState(field(order.collectionCost));
  const freightKey = `${order.actualShipping ?? ""}|${order.returnFreight ?? ""}|${order.collectionCost ?? ""}`;
  const [syncedFreight, setSyncedFreight] = useState(freightKey);
  if (freightKey !== syncedFreight) {
    setSyncedFreight(freightKey);
    setShipping(field(order.actualShipping));
    setReturning(field(order.returnFreight));
    setCollection(field(order.collectionCost));
  }
  const [freightState, freightAction, freightPending] = useActionState(saveFreightAction, initialState);
  return { ...flags, shipping, setShipping, returning, setReturning, collection, setCollection, freightState, freightAction, freightPending };
}
