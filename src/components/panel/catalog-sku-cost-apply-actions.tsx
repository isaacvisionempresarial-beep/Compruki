"use client";

import Link from "next/link";
import { CatalogSkuCostApplyButtons } from "@/components/panel/catalog-sku-cost-apply-buttons";
import { orderFocusHref } from "@/lib/store-order";
import type { SkuCostState } from "@/server/store-actions";

export function SkuCostApplyActions({
  canManageCommerce,
  pending,
  dirty,
  countedLabel,
  outsideLabel,
  countedCount,
  outsideCount,
  savedCostNumbers,
  state,
  onApply,
}: {
  canManageCommerce: boolean;
  pending: boolean;
  dirty: boolean;
  countedLabel: string;
  outsideLabel: string;
  countedCount: number;
  outsideCount: number;
  savedCostNumbers: string[];
  state: SkuCostState;
  onApply: (scope: "cuentan" | "fuera") => void;
}) {
  return (
    <>
      {savedCostNumbers.length > 0 ? (
        <p className="mt-1 text-sm leading-5">
          {savedCostNumbers.map((number) => (
            <Link key={number} href={orderFocusHref(number)} className="mr-2 font-semibold text-accent-strong">
              {number}
            </Link>
          ))}
        </p>
      ) : null}
      {state.error ? (
        <p role="alert" className="mt-1 text-sm font-semibold text-danger">
          {state.error}
        </p>
      ) : null}
      {state.saved > 0 ? (
        <p role="status" className="mt-1 text-sm text-accent-strong">
          {state.scope === "fuera"
            ? `Quedó anotado en ${state.saved === 1 ? "1 pedido que sigue fuera" : `${state.saved} pedidos que siguen fuera`}. No entran al margen ni a la utilidad. El precio y el total guardado no cambiaron.`
            : `Quedó anotado en ${state.saved === 1 ? "1 pedido que ya cuenta" : `${state.saved} pedidos que ya cuentan`}. Los que siguen fuera no cambiaron. El precio y el total guardado no cambiaron.`}
        </p>
      ) : null}
      <CatalogSkuCostApplyButtons
        canManageCommerce={canManageCommerce}
        pending={pending}
        dirty={dirty}
        countedLabel={countedLabel}
        outsideLabel={outsideLabel}
        countedCount={countedCount}
        outsideCount={outsideCount}
        onApply={onApply}
      />
    </>
  );
}
