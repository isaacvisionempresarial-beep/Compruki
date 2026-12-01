"use client";

import type { Dispatch, SetStateAction } from "react";
import { cx } from "@/lib/cx";
import { formatCop } from "@/lib/format";
import { MoneyField } from "@/components/panel/product-editor-shared";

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
      <div className="mt-1.5 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
        <MoneyField
          label="Precio"
          name="price"
          title="Precio de venta"
          value={amounts.price}
          readOnly={!canManageCommerce}
          onValue={(price) => setAmounts((current) => ({ ...current, price }))}
        />
        <MoneyField
          label="Costo"
          name="cost"
          title="Costo del producto"
          value={amounts.cost}
          readOnly={!canManageCommerce}
          onValue={(cost) => setAmounts((current) => ({ ...current, cost }))}
        />
        <MoneyField
          label="Envío"
          name="shipping"
          title="Envío estimado"
          value={amounts.shipping}
          readOnly={!canManageCommerce}
          onValue={(shipping) => setAmounts((current) => ({ ...current, shipping }))}
        />
        <MoneyField
          label="Comisiones"
          name="commissions"
          title="Comisiones estimadas"
          value={amounts.commissions}
          readOnly={!canManageCommerce}
          onValue={(commissions) => setAmounts((current) => ({ ...current, commissions }))}
        />
      </div>
      {margin !== null && margin < 0 ? (
        <p className="mt-1.5 text-[11px] text-warning">Margen negativo: revísalo antes de publicar.</p>
      ) : null}
    </>
  );
}