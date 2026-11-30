"use client";

import type { Dispatch, SetStateAction } from "react";
import { parsePesos, type CatalogProduct } from "@/lib/catalog";
import { cx } from "@/lib/cx";
import { formatCop } from "@/lib/format";
import { type StoredSkuLine } from "@/lib/store-order";
import { FichaDriftNotice, SkuCostApply } from "@/components/panel/catalog-shared";
import { MoneyField } from "@/components/panel/product-editor-shared";

export function ProductEditorPricingFields({
  amounts,
  setAmounts,
  margin,
  published,
  setPublished,
  unavailable,
  setUnavailable,
  canManageCommerce,
  storedLines,
  product,
  costPreview,
}: {
  amounts: { price: string; cost: string; shipping: string; commissions: string };
  setAmounts: Dispatch<SetStateAction<{ price: string; cost: string; shipping: string; commissions: string }>>;
  margin: number | null;
  published: boolean;
  setPublished: Dispatch<SetStateAction<boolean>>;
  unavailable: boolean;
  setUnavailable: Dispatch<SetStateAction<boolean>>;
  canManageCommerce: boolean;
  storedLines: StoredSkuLine[];
  product: CatalogProduct | null;
  costPreview: string;
}) {
  return (
    <div className="elevate-1 rounded-[12px] border border-line bg-card px-3 py-2.5">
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
      <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1.5 border-t border-line pt-2 text-sm">
        {canManageCommerce ? (
          <label className="inline-flex items-center gap-2">
            <input
              type="checkbox"
              name="published"
              checked={published}
              className="h-4 w-4"
              onChange={(event) => setPublished(event.target.checked)}
            />
            Publicado en tienda
          </label>
        ) : (
          <span className="text-muted">
            {published ? <input type="hidden" name="published" value="on" /> : null}
            {published ? "Publicado" : "Sin publicar"}
          </span>
        )}
        <label className="inline-flex items-center gap-2">
          <input
            type="checkbox"
            name="unavailable"
            checked={unavailable}
            className="h-4 w-4"
            onChange={(event) => setUnavailable(event.target.checked)}
          />
          No disponible para pedir
        </label>
      </div>
      <FichaDriftNotice
        lines={storedLines}
        amounts={{
          price: parsePesos(amounts.price),
          cost: parsePesos(amounts.cost),
          shipping: parsePesos(amounts.shipping),
          commissions: parsePesos(amounts.commissions),
        }}
      />
      {product ? (
        <SkuCostApply
          product={product}
          lines={storedLines}
          amounts={amounts}
          costPreview={costPreview}
          canManageCommerce={canManageCommerce}
        />
      ) : null}
    </div>
  );
}