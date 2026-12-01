"use client";

import type { Dispatch, SetStateAction } from "react";
import { cx } from "@/lib/cx";
import { formatCop } from "@/lib/format";
import { ProductEditorPricingAmountsFields } from "@/components/panel/product-editor-pricing-amounts-fields";

export function ProductEditorPricingAmounts({
  amounts,
  setAmounts,
  margin,
  canManageCommerce,
}: {
  amounts: { price: string; cost: string; shipping: string; commissions: string };
  setAmounts: Dispatch<SetStateAction<{ price: string; cost: string; shipping: string; commissions: string }>>;
  margin: number | null;
  canManageCommerce: boolean;
}) {
  return (
    <>
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Precio y estado</p>
        <p className={cx("text-sm font-bold tabular-nums", margin !== null && margin < 0 ? "text-warning" : "text-accent-strong")}>
          Margen {margin === null ? "—" : formatCop(margin)}
        </p>
      </div>
      {!canManageCommerce ? (
        <p className="mt-1 text-[11px] text-muted">Precio y publicación: solo propietario. Puedes cambiar disponibilidad.</p>
      ) : null}
      <ProductEditorPricingAmountsFields
        amounts={amounts}
        setAmounts={setAmounts}
        canManageCommerce={canManageCommerce}
      />
      {margin !== null && margin < 0 ? (
        <p className="mt-1.5 text-[11px] text-warning">Margen negativo: revísalo antes de publicar.</p>
      ) : null}
    </>
  );
}
