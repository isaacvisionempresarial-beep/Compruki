"use client";

import Link from "next/link";
import type { PublicProduct } from "@/server/catalog-store";
import { StoreHomeCatalogCardBody } from "@/components/store/store-home-catalog-card-body";
import { StoreHomeCatalogCardMedia } from "@/components/store/store-home-catalog-card-media";

export function StoreHomeCatalogCardLink({ product }: { product: PublicProduct }) {
  return (
    <Link href={`/tienda/producto/${product.sku}`} title="Abrirla no cambia el precio publicado ni crea un pedido." className="block">
      {product.images.length <= 1 ? <StoreHomeCatalogCardMedia product={product} /> : null}
      <StoreHomeCatalogCardBody product={product} />
    </Link>
  );
}
