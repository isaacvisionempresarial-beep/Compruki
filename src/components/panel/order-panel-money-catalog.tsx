"use client";

import { useActionState } from "react";
import { applyCatalogCostAction } from "@/server/store-actions";
import { initialState } from "@/components/panel/order-panel-shared";
import { CatalogCostFormBody } from "@/components/panel/order-panel-money-catalog-body";
import { catalogCostFormDerived } from "@/components/panel/order-panel-money-catalog-derived";
import type { CatalogCostFormProps } from "@/components/panel/order-panel-money-catalog-props";

export function CatalogCostForm({ order, guides, canManageOrderMoney }: CatalogCostFormProps) {
  const [costState, costAction, costPending] = useActionState(applyCatalogCostAction, initialState);
  const derived = catalogCostFormDerived(order, guides); if (!derived) return null;
  const { mixed, replacing, ready, canSave, preview } = derived;

  return (
    <form action={canManageOrderMoney ? costAction : undefined} onSubmit={canManageOrderMoney ? undefined : (event) => event.preventDefault()} className="mt-3 grid gap-2 rounded-[10px] border border-line bg-canvas px-3 py-2">
      <input type="hidden" name="orderId" value={order.id} /><p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Cifras</p><p className="mt-0.5 text-sm font-semibold">{replacing ? "Costo de la ficha de hoy" : "Costo de la ficha"}</p>
      <CatalogCostFormBody order={order} guides={guides} canManageOrderMoney={canManageOrderMoney} costPending={costPending} costState={costState} ready={ready} mixed={mixed} replacing={replacing} canSave={canSave} preview={preview} />
    </form>
  );
}
