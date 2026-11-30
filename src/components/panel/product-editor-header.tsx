import Link from "next/link";
import type { CatalogProduct } from "@/lib/catalog";
import { cx } from "@/lib/cx";
import { formatCop } from "@/lib/format";
import { CampaignLink, ProductMarks } from "@/components/panel/catalog-shared";

export function ProductEditorHeader({
  product,
  published,
  unavailable,
  margin,
}: {
  product: CatalogProduct | null;
  published: boolean;
  unavailable: boolean;
  margin: number | null;
}) {
  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Tienda</p>
          <ProductMarks product={{ published, available: !unavailable }} inline />
        </div>
        <h1 id="ficha-titulo" className="mt-0.5 text-[22px] leading-7 font-extrabold tracking-tight">
          {product ? product.title : "Nuevo producto"}
        </h1>
        <p className="mt-0.5 text-xs text-muted">
          {product ? `SKU ${product.sku}` : "Alta de producto"}
          {margin !== null ? (
            <>
              {" · "}
              <span className={cx("font-semibold tabular-nums", margin < 0 ? "text-warning" : "text-accent-strong")}>
                margen {formatCop(margin)}
              </span>
            </>
          ) : null}
        </p>
        {product ? <CampaignLink product={product} compact /> : null}
      </div>
      <Link
        href="/panel/catalogo"
        className="inline-flex h-9 shrink-0 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold hover:bg-subtle"
      >
        Volver al catálogo
      </Link>
    </div>
  );
}