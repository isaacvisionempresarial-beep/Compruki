"use client";
import Link from "next/link";
import type { PublicProduct } from "@/server/catalog-store";
import type { CartLine } from "@/components/store/cart-state";
import { CartItemRowInfoTitleMeta } from "@/components/store/cart-item-row-info-title-meta";
export function CartItemRowInfoTitleHead({ line, product, unit }: { line: CartLine; product: PublicProduct | null; unit: number | null }) {
  return (
    <div className="min-w-0">
      {product ? <Link href={`/tienda/producto/${product.sku}`} title="Abrirla no cambia el precio publicado ni crea un pedido."
        className="text-sm font-bold text-ink underline-offset-2 hover:text-accent-strong hover:underline">{product.title}</Link> : <p className="text-sm font-bold">Ya no está en la tienda</p>}
      <CartItemRowInfoTitleMeta line={line} product={product} unit={unit} />
    </div>
  );
}
