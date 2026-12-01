"use client";

import Link from "next/link";
import { useActionState } from "react";
import { parsePesos, type CatalogProduct } from "@/lib/catalog";
import {
  fichaDrift,
  orderFocusHref,
  outsideCostCopyNote,
  skuCostGroupNote,
  skuCostGroups,
  type StoredSkuLine,
} from "@/lib/store-order";
import { applySkuCatalogCostAction, type SkuCostState } from "@/server/store-actions";

export const skuCostInitial: SkuCostState = { error: null, saved: 0, scope: null };

export function SkuCostApply({
  product,
  lines,
  amounts,
  costPreview,
  canManageCommerce,
}: {
  product: CatalogProduct;
  lines: StoredSkuLine[];
  amounts: { cost: string; shipping: string; commissions: string };
  costPreview: string;
  canManageCommerce: boolean;
}) {
  const [state, action, pending] = useActionState(applySkuCatalogCostAction, skuCostInitial);
  const saved = fichaDrift(lines, {
    price: product.price,
    cost: product.cost,
    shipping: product.shipping,
    commissions: product.commissions,
  });
  if (saved.costNumbers.length === 0 && state.saved === 0) return null;
  const dirty =
    parsePesos(amounts.cost) !== product.cost ||
    parsePesos(amounts.shipping) !== product.shipping ||
    parsePesos(amounts.commissions) !== product.commissions;
  const groups = skuCostGroups(lines, {
    cost: product.cost,
    shipping: product.shipping,
    commissions: product.commissions,
  });
  const plan = skuCostGroupNote(groups);
  const outsideCopy = outsideCostCopyNote(lines, {
    cost: product.cost,
    shipping: product.shipping,
    commissions: product.commissions,
  });
  const countedLabel =
    groups.counted.length === 1 ? "1 pedido que ya cuenta" : `${groups.counted.length} pedidos que ya cuentan`;
  const outsideLabel =
    groups.outside.length === 1 ? "1 pedido que sigue fuera" : `${groups.outside.length} pedidos que siguen fuera`;
  return (
    <div className="mt-2 rounded-[8px] border border-line bg-canvas px-2.5 py-2">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Pedidos con otra cifra</p>
      <p className="mt-0.5 text-[11px] text-muted">
        {canManageCommerce
          ? "Copia el costo guardado a pedidos. No cambia el precio de cada pedido."
          : "Solo el propietario puede copiar estas cifras a los pedidos."}
      </p>
      {plan ? <p className="mt-1 text-[11px] text-warning">{plan}</p> : null}
      {outsideCopy ? <p className="mt-1 text-[11px]">{outsideCopy}</p> : null}
      {costPreview ? <p className="mt-1 text-[11px]">{costPreview}</p> : null}
      {dirty ? (
        <p className="mt-1 text-[11px] text-warning">Guarda la ficha primero; usa lo ya guardado.</p>
      ) : null}
      {saved.costNumbers.length > 0 ? (
        <p className="mt-1 text-sm leading-5">
          {saved.costNumbers.map((number) => (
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
      {canManageCommerce ? (
        <nav aria-label="Herramientas" className="mt-2 flex flex-wrap items-center gap-2">
          <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Herramientas</span>
          <button
            type="button"
            title="No toca a los que siguen fuera. El precio y el total guardado no cambian."
            disabled={pending || dirty || groups.counted.length === 0}
            className={`inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold ${
              pending ? "disabled:cursor-wait" : "disabled:cursor-not-allowed"
            }`}
            onClick={() => {
              const data = new FormData();
              data.set("sku", product.sku);
              data.set("scope", "cuentan");
              action(data);
            }}
          >
            {pending ? "…" : `Usar las cifras de hoy en ${countedLabel}`}
          </button>
          <button
            type="button"
            title="No los mete al margen ni a la utilidad. El precio y el total guardado no cambian."
            disabled={pending || dirty || groups.outside.length === 0}
            className={`inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold ${
              pending ? "disabled:cursor-wait" : "disabled:cursor-not-allowed"
            }`}
            onClick={() => {
              const data = new FormData();
              data.set("sku", product.sku);
              data.set("scope", "fuera");
              action(data);
            }}
          >
            {pending ? "…" : `Usarlas en ${outsideLabel}`}
          </button>
        </nav>
      ) : null}
    </div>
  );
}