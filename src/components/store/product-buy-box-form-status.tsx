"use client";

import { formatCop } from "@/lib/format";
import type { PublicProduct } from "@/server/catalog-store";
export { ProductBuyBoxFormFootnotes } from "@/components/store/product-buy-box-form-footnotes";

export function ProductBuyBoxFormPreview({ product, canBuy, cartReady, nextQuantity, already, capped }: { product: PublicProduct; canBuy: boolean; cartReady: boolean; nextQuantity: number; already: number; capped: boolean; }) {
  if (!canBuy || !cartReady) return null;
  return (
    <p className="text-xs leading-5 text-muted">{`Quedarán ${nextQuantity} ${nextQuantity === 1 ? "unidad" : "unidades"} · ${formatCop(product.price * nextQuantity)} al recibir${already > 0 ? ` (ya había ${already})` : ""}${capped ? " · máx. 5" : ""}. No registra pedido ni es dinero cobrado.`}</p>
  ); }
