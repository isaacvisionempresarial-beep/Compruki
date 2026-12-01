"use client";

import { formatCop } from "@/lib/format";
import type { PublicProduct } from "@/server/catalog-store";

export function ProductBuyBoxFormPreview({
  product,
  canBuy,
  cartReady,
  nextQuantity,
  already,
  capped,
}: {
  product: PublicProduct;
  canBuy: boolean;
  cartReady: boolean;
  nextQuantity: number;
  already: number;
  capped: boolean;
}) {
  if (!canBuy || !cartReady) return null;
  return (
    <p className="text-xs leading-5 text-muted">
      {`Quedarán ${nextQuantity} ${nextQuantity === 1 ? "unidad" : "unidades"} · ${formatCop(product.price * nextQuantity)} al recibir${already > 0 ? ` (ya había ${already})` : ""}${capped ? " · máx. 5" : ""}. No registra pedido ni es dinero cobrado.`}
    </p>
  );
}

export function ProductBuyBoxFormFootnotes({ added }: { added: boolean }) {
  return (
    <>
      <p className="text-xs leading-5 text-muted">
        Pedirlo lleva al pago. No confirma el pedido ni cobra. Agregarlo no registra pedido ni cobra.
      </p>
      {added ? (
        <p className="text-sm text-accent-strong" role="status">
          Quedó en el carrito. No registra pedido ni es dinero cobrado.
        </p>
      ) : null}
    </>
  );
}
