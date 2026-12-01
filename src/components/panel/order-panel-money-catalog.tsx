"use client";

import { useActionState } from "react";
import { adoptCatalogCosts, catalogCostLines, catalogCostMix, type CostGuide, type StoreOrder } from "@/lib/store-order";
import { applyCatalogCostAction } from "@/server/store-actions";
import { initialState } from "@/components/panel/order-panel-shared";
import { CatalogCostFormCopy, catalogCostPreview } from "@/components/panel/catalog-cost-form-copy";
import { CatalogCostFormTools } from "@/components/panel/order-panel-money-catalog-tools";
import { catalogCostFormHelp } from "@/components/panel/order-panel-money-catalog-copy";

export function CatalogCostForm({
  order,
  guides,
  canManageOrderMoney,
}: {
  order: StoreOrder;
  guides: CostGuide[];
  canManageOrderMoney: boolean;
}) {
  const [costState, costAction, costPending] = useActionState(applyCatalogCostAction, initialState);
  const adopted = adoptCatalogCosts(order, guides);
  const mix = catalogCostMix(order.lines, adopted.lines);
  const mixed = mix.filled && mix.replaced;
  const replacing = adopted.mode === "reemplazar";
  if (adopted.mode === "igual" && !adopted.error && catalogCostLines(order, guides).length === 0) return null;
  const ready = !adopted.error && adopted.mode !== "igual";
  const canSave = ready;
  const preview = ready ? catalogCostPreview(order, adopted.lines) : null;

  return (
    <form
      action={canManageOrderMoney ? costAction : undefined}
      onSubmit={canManageOrderMoney ? undefined : (event) => event.preventDefault()}
      className="mt-3 grid gap-2 rounded-[10px] border border-line bg-canvas px-3 py-2"
    >
      <input type="hidden" name="orderId" value={order.id} />
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Cifras</p>
      <p className="mt-0.5 text-sm font-semibold">{replacing ? "Costo de la ficha de hoy" : "Costo de la ficha"}</p>
      <CatalogCostFormCopy
        order={order}
        guides={guides}
        ready={ready}
        replacing={replacing}
        mixed={mixed}
        preview={preview}
      />
      {costState.orderId === order.id && costState.error ? (
        <p role="alert" className="text-sm font-semibold text-danger">
          {costState.error}
        </p>
      ) : null}
      <p className="text-sm leading-5 text-muted">
        {catalogCostFormHelp({ canManageOrderMoney, canSave, mixed, replacing })}
      </p>
      <CatalogCostFormTools
        canManageOrderMoney={canManageOrderMoney}
        canSave={canSave}
        costPending={costPending}
        mixed={mixed}
        replacing={replacing}
      />
    </form>
  );
}
