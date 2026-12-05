import Link from "next/link";
import { formatCop } from "@/lib/format";
import type { PublicProduct } from "@/server/catalog-store";
import { CatalogPhoto } from "@/components/store/catalog-photo";

export function ProductSuggestedSection({
  products,
  sameShipDiscountCop = 0,
}: {
  products: PublicProduct[];
  /** Descuento COP por unidad adicional del mismo envío (parámetro de compras agrupadas). */
  sameShipDiscountCop?: number;
}) {
  if (products.length === 0) return null;
  const discount = Math.max(0, Math.floor(sameShipDiscountCop));
  return (
    <section
      className="store-rise mt-8 border-t border-line pt-6"
      style={{ animationDelay: "160ms" }}
      aria-labelledby="sugeridos-mismo-envio"
    >
      <h2 id="sugeridos-mismo-envio" className="store-display text-lg font-semibold tracking-tight">
        También del mismo envío
      </h2>
      <p className="mt-1 max-w-2xl text-sm leading-5 text-muted">
        Si los agregas a la misma compra, salen juntos en un solo envío
        {discount > 0
          ? ` y obtienes ${formatCop(discount)} de descuento por cada producto adicional`
          : ""}
        . Toca uno para verlo y agregarlo al carrito.
      </p>
      <ul className="mt-4 flex gap-3 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {products.map((item) => (
          <li key={item.sku} className="w-[9.5rem] shrink-0">
            <Link
              href={`/tienda/producto/${encodeURIComponent(item.sku)}`}
              className="block rounded-[16px] border border-line bg-card p-2 transition hover:border-accent/40 hover:bg-subtle"
            >
              {item.hasImage ? (
                <CatalogPhoto
                  sku={item.sku}
                  alt={item.title}
                  query={item.images[0]?.id ? `m=${encodeURIComponent(item.images[0].id)}` : undefined}
                  frameClassName="aspect-square w-full rounded-[12px] bg-subtle"
                  imgClassName="h-full w-full object-cover"
                  note=""
                />
              ) : (
                <div className="grid aspect-square place-items-center rounded-[12px] bg-subtle text-[11px] text-muted">
                  Sin foto
                </div>
              )}
              <p className="mt-2 line-clamp-2 text-xs font-semibold leading-4 text-ink">{item.title}</p>
              <p className="mt-1 text-[11px] font-bold tabular-nums text-accent-strong">{formatCop(item.price)}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
