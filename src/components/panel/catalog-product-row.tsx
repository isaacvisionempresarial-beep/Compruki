"use client";

import Link from "next/link";
import { productMargin, type CatalogProduct } from "@/lib/catalog";
import { campaignPath } from "@/lib/campaign";
import { formatCop } from "@/lib/format";
import { orderFocusHref, pendingSizeHoldPhrase } from "@/lib/store-order";
import { cx } from "@/lib/cx";
import { ProductMarks, driftLinkTitle } from "@/components/panel/catalog-shared";
import { CatalogRowLifecycle } from "@/components/panel/catalog-product-row-lifecycle";

export function CatalogProductRow({
  product,
  hasOrders,
  hold,
  drift,
  openQuestionCount,
  canManageCommerce,
}: {
  product: CatalogProduct;
  hasOrders: boolean;
  hold: { orders: number; kind: "talla" | "tamano" } | null;
  drift: {
    note: string;
    plan: string;
    preview: string;
    outside: string;
    numbers: string[];
    pending: string[];
    cancel: string[];
    incidence: string[];
    returned: string[];
  } | null;
  openQuestionCount: number;
  canManageCommerce: boolean;
}) {
  const margin = productMargin(product);
  const cover = product.assets.find((asset) => asset.kind === "image");
  const sizeCount = product.variants.length;
  const sizeWord =
    product.sizeKind === "tamano"
      ? sizeCount === 1
        ? "tamaño"
        : "tamaños"
      : sizeCount === 1
        ? "talla"
        : "tallas";
  const meta = [
    `SKU ${product.sku}`,
    product.category || "",
    sizeCount > 0 ? `${sizeCount} ${sizeWord}` : "",
  ]
    .filter(Boolean)
    .join(" · ");

  return (
    <li className="px-3 py-2">
      <div className="flex items-start gap-3">
        <div className="grid size-14 shrink-0 place-items-center overflow-hidden rounded-[10px] border border-line bg-subtle">
          {cover || product.image ? (
            // Miniatura local del panel; next/image no aporta en esta fila densa.
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={cover ? `/panel/imagen/${product.sku}?m=${cover.id}` : `/panel/imagen/${product.sku}`}
              alt=""
              className="h-full w-full object-contain"
            />
          ) : (
            <span className="px-1 text-center" title="El precio de la ficha no cambia.">
              <span className="block text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vacío</span>
              <span className="mt-0.5 block text-[10px] font-semibold text-muted">Sin foto</span>
            </span>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-3">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="truncate text-sm font-bold tracking-tight">{product.title}</h2>
                <ProductMarks product={product} inline />
              </div>
              <p className="mt-0.5 truncate text-xs text-muted" title={meta}>
                {meta}
              </p>
              {hold ? (
                <p className="mt-1 truncate text-xs font-semibold text-warning">
                  {pendingSizeHoldPhrase(hold.orders, hold.kind, "ficha")}
                </p>
              ) : null}
              {openQuestionCount > 0 ? (
                <p className="mt-1 truncate text-xs font-semibold text-warning">
                  {openQuestionCount === 1 ? "1 pregunta abierta" : `${openQuestionCount} preguntas abiertas`}
                </p>
              ) : null}
            </div>

            <nav aria-label="Línea" className="flex shrink-0 flex-wrap items-center gap-1.5">
              <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Línea</span>
              {product.published ? (
                <a
                  href={campaignPath(product.sku)}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold hover:bg-canvas"
                >
                  Visitar
                </a>
              ) : null}
              <Link
                href={
                  openQuestionCount > 0
                    ? `/panel/catalogo/${product.sku}#preguntas-abiertas`
                    : `/panel/catalogo/${product.sku}`
                }
                title={
                  openQuestionCount > 0
                    ? ""
                    : ""
                }
                className="inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold hover:bg-canvas"
              >
                {canManageCommerce ? "Editar" : "Editar textos"}
              </Link>
              <CatalogRowLifecycle product={product} hasOrders={hasOrders} canManageCommerce={canManageCommerce} />
            </nav>
          </div>

          <p className="mt-1.5 flex flex-wrap gap-x-3 gap-y-1 text-xs tabular-nums">
            <span>
              <span className="text-muted">Precio de la ficha </span>
              <span className="font-semibold">{formatCop(product.price)}</span>
            </span>
            <span className="text-muted">
              Costo <span className="tabular-nums">{formatCop(product.cost)}</span>
            </span>
            <span>
              <span className="text-muted">Margen estimado </span>
              <span className={cx("font-bold", margin < 0 ? "text-warning" : "text-accent-strong")}>
                {formatCop(margin)}
              </span>
            </span>
          </p>
          <p className="mt-1 text-xs leading-5 text-muted">El precio y el margen son de la ficha. No son dinero cobrado.</p>
          {drift ? (
            <div className="mt-1 text-xs leading-5 text-warning">
              <p>{drift.note}</p>
              {drift.plan ? <p className="mt-1">{drift.plan}</p> : null}
              {drift.preview ? <p className="mt-1">{drift.preview}</p> : null}
              {drift.outside ? <p className="mt-1">{drift.outside}</p> : null}
              {drift.numbers.length > 0 ? (
                <p className="mt-0.5">
                  {drift.numbers.map((number) => (
                    <Link
                      key={number}
                      href={orderFocusHref(number)}
                      title={driftLinkTitle(number, drift)}
                      className="mr-2 font-semibold text-accent-strong"
                    >
                      {number}
                    </Link>
                  ))}
                </p>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>
    </li>
  );
}