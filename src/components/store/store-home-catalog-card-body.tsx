import type { PublicProduct } from "@/server/catalog-store";
import { formatCop } from "@/lib/format";
import { cx } from "@/lib/cx";

export function StoreHomeCatalogCardBody({ product }: { product: PublicProduct }) {
  return (
    <div className="flex flex-col gap-1.5 p-3">
      <div className="flex flex-wrap items-center gap-1.5">
        <p
          className={cx(
            "inline-flex rounded-[8px] px-2 py-0.5 text-[10px] font-bold tracking-[0.06em] uppercase",
            product.available ? "bg-accent-tint text-accent-strong" : "bg-coral-tint text-coral-strong",
          )}
        >
          {product.available ? "Disponible" : "No disponible"}
        </p>
        {product.category ? (
          <span className="truncate text-[11px] font-semibold text-muted">{product.category}</span>
        ) : null}
      </div>
      <h3 className="store-display line-clamp-2 text-[15px] leading-5 font-bold tracking-tight">{product.title}</h3>
      {product.sizeKind && product.variants.length > 0 ? (
        <p className="line-clamp-1 text-xs text-muted">
          {product.sizeKind === "tamano" ? "Tamaños" : "Tallas"}: {product.variants.join(", ")}
        </p>
      ) : null}
      <div className="mt-auto flex items-end justify-between gap-2 pt-1">
        <div>
          <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Precio</p>
          <p className="text-lg font-extrabold tracking-tight tabular-nums">{formatCop(product.price)}</p>
        </div>
        <span className="inline-flex h-9 shrink-0 items-center rounded-[10px] bg-primary px-3 text-xs font-semibold text-on-dark transition-colors group-hover:bg-primary-soft">
          Ver
        </span>
      </div>
      <p className="text-[11px] leading-4 text-muted">Pagas al recibir · Envío aparte</p>
    </div>
  );
}
