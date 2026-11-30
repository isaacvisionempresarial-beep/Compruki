"use client";

import { useActionState, useEffect, useMemo, useRef, useState, type ChangeEvent, type ReactNode } from "react";
import Link from "next/link";
import { MAX_PRODUCT_IMAGES, parsePesos, parseVariants, productMargin, type CatalogProduct } from "@/lib/catalog";
import { prepareProductImage } from "@/lib/prepare-image";
import { formatCop, formatDay } from "@/lib/format";
import { campaignPath } from "@/lib/campaign";
import { formatAnswersForDisplay } from "@/lib/product-answers";
import { catalogDriftText, fichaDrift, fichaDriftNote, orderFocusHref, pendingSizeHoldPhrase, pendingSizeHolds, outsideCostCopyNote, skuCostGroupNote, skuCostGroups, skuCostPreviewNote, storedSkuLines, type StoredSkuLine, type StoreOrder } from "@/lib/store-order";
import { cx } from "@/lib/cx";
import { usePanelQuery } from "@/components/panel/panel-shell";
import { PhotoCarousel } from "@/components/photo-carousel";
import {
  deactivateProductAction,
  deleteProductAction,
  type ProductLifecycleState,
} from "@/server/catalog-actions";
import { applySkuCatalogCostAction, type SkuCostState } from "@/server/store-actions";

const filters = [
  { id: "todos", label: "Todos" },
  { id: "diferencia", label: "Otra cifra" },
  { id: "preguntas", label: "Preguntas abiertas" },
  { id: "tienda", label: "En tienda" },
  { id: "agotados", label: "Publicado no pedible" },
  { id: "ocultos", label: "Borrador" },
] as const;

type FilterId = (typeof filters)[number]["id"];

const lifecycleInitial: ProductLifecycleState = { error: null, message: null };
const skuCostInitial: SkuCostState = { error: null, saved: 0, scope: null };

export function CatalogScreen({
  products,
  orders,
  canManageCommerce = false,
  openQuestionCounts = {},
  initialFilter = "todos",
}: {
  products: CatalogProduct[];
  orders: StoreOrder[];
  canManageCommerce?: boolean;
  openQuestionCounts?: Record<string, number>;
  initialFilter?: FilterId;
}) {
  const [filter, setFilter] = useState<FilterId>(() =>
    filters.some((item) => item.id === initialFilter) ? initialFilter : "todos",
  );
  const query = usePanelQuery().trim().toLocaleLowerCase("es");
  const skusInOrders = useMemo(() => {
    const skus = new Set<string>();
    for (const order of orders) {
      for (const line of order.lines) skus.add(line.sku);
    }
    return skus;
  }, [orders]);
  const holds = useMemo(
    () =>
      pendingSizeHolds(
        orders,
        products.map((product) => ({ sku: product.sku, variants: product.variants, sizeKind: product.sizeKind ?? null })),
      ),
    [orders, products],
  );
  const rowDrift = useMemo(() => {
    const notes = new Map<string, { note: string; plan: string; preview: string; outside: string; numbers: string[]; pending: string[]; cancel: string[]; incidence: string[]; returned: string[] }>();
    for (const product of products) {
      const drift = fichaDrift(storedSkuLines(orders, product.sku), {
        price: product.price,
        cost: product.cost,
        shipping: product.shipping,
        commissions: product.commissions,
      });
      const note = fichaDriftNote(drift, product.price);
      if (!note) continue;
      notes.set(product.sku, {
        note,
        plan: skuCostGroupNote(
          skuCostGroups(storedSkuLines(orders, product.sku), {
            cost: product.cost,
            shipping: product.shipping,
            commissions: product.commissions,
          }),
        ),
        preview: skuCostPreviewNote(orders, product.sku, {
          sku: product.sku,
          cost: product.cost,
          shipping: product.shipping,
          commissions: product.commissions,
        }),
        outside: outsideCostCopyNote(storedSkuLines(orders, product.sku), {
          cost: product.cost,
          shipping: product.shipping,
          commissions: product.commissions,
        }),
        numbers: [...new Set([...drift.priceNumbers, ...drift.costNumbers])],
        pending: drift.pendingNumbers,
        cancel: drift.cancelNumbers,
        incidence: drift.incidenceNumbers,
        returned: drift.returnedNumbers,
      });
    }
    return notes;
  }, [orders, products]);
  const driftText = useMemo(() => catalogDriftText(products, orders), [orders, products]);

  const searched = useMemo(
    () =>
      products.filter((product) => {
        if (!query) return true;
        const openCount = openQuestionCounts[product.sku] ?? 0;
        const openPhrase =
          openCount > 0
            ? openCount === 1
              ? "1 pregunta abierta"
              : `${openCount} preguntas abiertas`
            : "";
        return (
          product.title.toLocaleLowerCase("es").includes(query) ||
          product.sku.toLocaleLowerCase("es").includes(query) ||
          product.category.toLocaleLowerCase("es").includes(query) ||
          product.highlights.toLocaleLowerCase("es").includes(query) ||
          product.answers.toLocaleLowerCase("es").includes(query) ||
          product.variants.some((name) => name.toLocaleLowerCase("es").includes(query)) ||
          (holds.get(product.sku) ? pendingSizeHoldPhrase(holds.get(product.sku)!.orders, holds.get(product.sku)!.kind, "ficha") : "")
            .toLocaleLowerCase("es")
            .includes(query) ||
          openPhrase.toLocaleLowerCase("es").includes(query) ||
          (rowDrift.get(product.sku)?.note ?? "").toLocaleLowerCase("es").includes(query) ||
          (rowDrift.get(product.sku)?.plan ?? "").toLocaleLowerCase("es").includes(query) ||
          (rowDrift.get(product.sku)?.preview ?? "").toLocaleLowerCase("es").includes(query) ||
          (rowDrift.get(product.sku)?.outside ?? "").toLocaleLowerCase("es").includes(query) ||
          (rowDrift.get(product.sku)?.numbers ?? []).some((number) => number.toLocaleLowerCase("es").includes(query))
        );
      }),
    [products, query, holds, rowDrift, openQuestionCounts],
  );
  const visible = useMemo(
    () =>
      searched.filter((product) =>
        matches(product, filter, rowDrift.has(product.sku), openQuestionCounts[product.sku] ?? 0),
      ),
    [searched, filter, rowDrift, openQuestionCounts],
  );

  return (
    <div className="mx-auto max-w-[1600px] pb-8">
      <div className="min-w-0">
        <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Tienda</p>
        <h1 className="mt-0.5 text-[24px] leading-7 font-extrabold tracking-tight">Catálogo</h1>
        <p className="mt-1 max-w-2xl text-sm leading-5 text-muted">
          Catálogo interno. Precio y margen de la ficha. No son el total de un pedido ni dinero cobrado. Desactivar no cambia el precio ni la publicación. Dropi no está conectado.
        </p>
      </div>
      {!canManageCommerce ? (
        <p className="mt-2 text-sm text-muted">Solo el propietario crea productos. No cobra.</p>
      ) : null}
      <nav aria-label="Herramientas" className="mt-3 flex flex-wrap items-center gap-2">
        <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Herramientas</span>
        {canManageCommerce ? (
          <Link
            href="/panel/catalogo/nuevo"
           
            className="inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold hover:bg-subtle"
          >
            Nuevo producto
          </Link>
        ) : null}
        <button
          type="button"
          disabled
          title="Disponible cuando Dropi esté autorizado. No cobra."
          className="inline-flex h-9 cursor-not-allowed items-center justify-center rounded-[10px] bg-subtle px-3 text-sm font-semibold text-muted"
        >
          Importar desde Dropi
          <span className="sr-only">, pendiente de autorización</span>
        </button>
      </nav>

      <section className="mt-5" aria-labelledby="fichas-titulo">
        <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Inventario</p>
        <h2 id="fichas-titulo" className="mt-0.5 text-base font-bold">Fichas</h2>
        <p className="mt-0.5 max-w-2xl text-xs leading-5 text-muted">
          {canManageCommerce
            ? "Cada ficha guarda precio, costo, publicación y fotos. Se edita en su página."
            : "Textos, fotos y disponibilidad se editan en su página. Precio, publicación y alta los guarda el propietario."}{" "}
          Lo publicado se ve en la tienda. Copiar el enlace no cambia el precio ni crea una campaña. Lo vendido está en Rentabilidad.
        </p>
        <nav aria-label="Vista" className="mt-3 flex flex-wrap items-center gap-2">
          <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vista</span>
          <Link href="/panel/rentabilidad" className="inline-flex h-9 items-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold text-ink hover:bg-subtle">
            Ver rentabilidad
          </Link>
        </nav>
        <div className="elevate-1 mt-3 rounded-[14px] border border-line bg-card px-3 py-3">
          <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Lista</p>
          <div className="mt-3 flex flex-wrap gap-2" role="radiogroup" aria-label="Filtrar productos">
            {filters.map((item) => {
              const count = searched.filter((product) =>
                matches(product, item.id, rowDrift.has(product.sku), openQuestionCounts[product.sku] ?? 0),
              ).length;
              const selectedFilter = filter === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="radio"
                  aria-checked={selectedFilter}
                  className={cx(
                    "min-h-9 rounded-[10px] px-2.5 text-sm font-semibold",
                    selectedFilter ? "bg-primary text-on-dark" : "border border-line bg-canvas text-muted",
                  )}
                  onClick={() => setFilter(item.id)}
                >
                  {item.label}
                  <span className="ml-1 tabular-nums">{count}</span>
                </button>
              );
            })}
          </div>
        </div>
        {rowDrift.size > 0 ? (
          <p className="mt-3 text-xs leading-5 text-warning">
            Si la ficha de hoy no es el precio o el costo guardado, va en esa fila. Pendiente o cancelado no entra al margen ni a la utilidad. En incidencia no suma como venta confirmada. Devuelto, el total no entra a la utilidad. Abrir el pedido no reescribe el total ni cobra.
          </p>
        ) : null}
        <CatalogDriftSheet text={driftText} />

          {visible.length === 0 ? (
            <div className="elevate-1 mt-3 rounded-[14px] border border-line bg-card px-3 py-2">
              <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vacío</p>
              <p className="mt-0.5 text-sm leading-5 text-muted">
                {catalogEmptyMessage(products.length, searched.length, filter, query, canManageCommerce)}
              </p>
              {products.length === 0 && canManageCommerce ? (
                <nav aria-label="Herramientas" className="mt-3 flex flex-wrap items-center gap-2">
                  <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Herramientas</span>
                  <Link
                    href="/panel/catalogo/nuevo"
                   
                    className="inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold text-ink hover:bg-subtle"
                  >
                    Nuevo producto
                  </Link>
                </nav>
              ) : null}
            </div>
          ) : (
            <ul className="elevate-1 mt-3 divide-y divide-line overflow-hidden rounded-[14px] border border-line bg-card">
              {visible.map((product) => (
                <CatalogProductRow
                  key={product.id}
                  product={product}
                  hasOrders={skusInOrders.has(product.sku)}
                  hold={holds.get(product.sku) ?? null}
                  drift={rowDrift.get(product.sku) ?? null}
                  openQuestionCount={openQuestionCounts[product.sku] ?? 0}
                  canManageCommerce={canManageCommerce}
                />
              ))}
            </ul>
          )}
      </section>
    </div>
  );
}

function CatalogProductRow({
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
  drift: { note: string; plan: string; preview: string; outside: string; numbers: string[]; pending: string[]; cancel: string[]; incidence: string[]; returned: string[] } | null;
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

function CatalogRowLifecycle({
  product,
  hasOrders,
  canManageCommerce,
}: {
  product: CatalogProduct;
  hasOrders: boolean;
  canManageCommerce: boolean;
}) {
  const [deleteState, deleteAction, deletePending] = useActionState(deleteProductAction, lifecycleInitial);
  const [deactivateState, deactivateAction, deactivatePending] = useActionState(
    deactivateProductAction,
    lifecycleInitial,
  );
  const [confirmDelete, setConfirmDelete] = useState(false);

  if (!canManageCommerce) {
    if (!product.available) {
      return <span className="text-xs font-semibold text-muted">{deactivateState.message ?? "Inactivo"}</span>;
    }
    return (
      <form action={deactivateAction} className="contents">
        <input type="hidden" name="id" value={product.id} />
        <button
          type="submit"
          disabled={deactivatePending}
          title={
            deactivateState.error
              ? deactivateState.error
              : "No se puede pedir. No cambia el precio ni la publicación."
          }
          className={`inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold hover:bg-canvas ${
            deactivatePending ? "cursor-wait opacity-70" : ""
          }`}
        >
          {deactivatePending ? "…" : "Desactivar"}
        </button>
      </form>
    );
  }

  if (!hasOrders) {
    if (confirmDelete) {
      return (
        <form action={deleteAction} className="contents">
          <input type="hidden" name="id" value={product.id} />
          <button
            type="submit"
            title={
              deleteState.error
                ? deleteState.error
                : "Quita el producto del catálogo. No cobra ni confirma un pedido."
            }
            disabled={deletePending}
            className={`inline-flex h-9 items-center justify-center rounded-[10px] bg-danger px-3 text-sm font-semibold text-on-dark ${
              deletePending ? "cursor-wait opacity-70" : ""
            }`}
          >
            {deletePending ? "…" : "Confirmar"}
          </button>
          <button
            type="button"
            title="No lo quita ni cobra."
            className="inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold"
            onClick={() => setConfirmDelete(false)}
          >
            No
          </button>
        </form>
      );
    }
    return (
      <button
        type="button"
        title="Todavía no elimina. No cobra."
        className="inline-flex h-9 items-center justify-center rounded-[10px] border border-danger bg-card px-3 text-sm font-semibold text-danger hover:bg-danger-tint"
        onClick={() => setConfirmDelete(true)}
      >
        Eliminar
      </button>
    );
  }

  if (!product.available) {
    return <span className="text-xs font-semibold text-muted">{deactivateState.message ?? "Inactivo"}</span>;
  }

  return (
    <form action={deactivateAction} className="contents">
      <input type="hidden" name="id" value={product.id} />
      <button
        type="submit"
        disabled={deactivatePending}
        title={
          deactivateState.error
            ? deactivateState.error
            : "Hay pedidos con este producto; no se puede eliminar. Desactivar no cambia el precio ni la publicación."
        }
        className={`inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold hover:bg-canvas ${
          deactivatePending ? "cursor-wait opacity-70" : ""
        }`}
      >
        {deactivatePending ? "…" : "Desactivar"}
      </button>
    </form>
  );
}

function catalogEmptyMessage(total: number, searched: number, filter: FilterId, query: string, canManageCommerce: boolean) {
  if (total === 0) {
    return canManageCommerce
      ? "Todavía no hay productos en el catálogo. Crea uno a mano. No cobra. Importar desde Dropi sigue pendiente de autorización."
      : "Todavía no hay productos en el catálogo. Solo el propietario puede crear uno. No cobra. Importar desde Dropi sigue pendiente de autorización.";
  }
  if (query && searched === 0) return "Ningún producto coincide con la búsqueda.";
  if (filter === "diferencia") return "Ninguna ficha tiene otro precio o costo guardado.";
  if (filter === "preguntas") return "Ninguna ficha tiene preguntas abiertas.";
  if (filter === "tienda") return "No hay productos en tienda.";
  if (filter === "ocultos") return "No hay borradores.";
  if (filter === "agotados") return "No hay publicados no pedibles.";
  return "No hay productos en este grupo.";
}

function matches(product: CatalogProduct, filter: FilterId, drifted: boolean, openQuestionCount: number) {
  if (filter === "diferencia") return drifted;
  if (filter === "preguntas") return openQuestionCount > 0;
  if (filter === "tienda") return product.published && product.available;
  if (filter === "ocultos") return !product.published;
  if (filter === "agotados") return product.published && !product.available;
  return true;
}

function driftLinkTitle(
  number: string,
  hold: { pending: string[]; cancel: string[]; incidence: string[]; returned: string[] },
) {
  if (hold.pending.includes(number) || hold.cancel.includes(number)) {
    return "No entra al margen ni a la utilidad.";
  }
  if (hold.incidence.includes(number)) {
    return "No suma como venta confirmada mientras dure.";
  }
  if (hold.returned.includes(number)) {
    return "El total guardado no entra a la utilidad.";
  }
  return "";
}

function CampaignLink({
  product,
  compact = false,
}: {
  product: Pick<CatalogProduct, "title" | "sku" | "published" | "available">;
  compact?: boolean;
}) {
  const [copied, setCopied] = useState<"ok" | "fail" | null>(null);
  const path = campaignPath(product.sku);

  function copy() {
    const url = `${window.location.origin}${path}`;
    const area = document.createElement("textarea");
    area.value = url;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.top = "0";
    area.style.left = "0";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.focus();
    area.select();
    let copiedByCommand = false;
    try {
      copiedByCommand = document.execCommand("copy");
    } catch {
      copiedByCommand = false;
    }
    area.remove();
    if (copiedByCommand) {
      setCopied("ok");
      return;
    }
    void navigator.clipboard.writeText(url).then(
      () => setCopied("ok"),
      () => setCopied("fail"),
    );
  }

  if (!product.published) {
    if (compact) return null;
    return <p className="mt-1 text-xs leading-5 text-muted">Sin publicar: no tiene enlace para una campaña. No cobra.</p>;
  }

  if (compact) {
    return (
      <nav aria-label="Vista" className="mt-2 flex flex-wrap items-center gap-2">
        <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vista</span>
        <a href={path} target="_blank" rel="noreferrer" className="inline-flex h-9 items-center rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold text-ink hover:bg-subtle">
          Abrir
        </a>
        <button
          type="button"
          className="inline-flex h-9 items-center rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold text-ink hover:bg-subtle"
          aria-label={`Copiar enlace de ${product.title}`}
         
          onClick={copy}
        >
          {copied === "ok" ? "Copiado" : "Copiar enlace"}
        </button>
        {copied === "ok" ? <span className="text-xs text-accent-strong">No cambia el precio ni crea la campaña.</span> : null}
        {product.available ? null : <span className="text-xs text-warning">Se abre, pero no se puede pedir.</span>}
        {copied === "fail" ? (
          <span role="alert" className="text-xs text-danger">
            No se pudo copiar.
          </span>
        ) : null}
      </nav>
    );
  }

  return (
    <div className="mt-1">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Campaña</p>
      <p className="mt-0.5 text-sm font-semibold">Enlace de campaña</p>
      <p className="mt-1 text-xs leading-5 break-all text-muted" title={path}>
        {path}
      </p>
      {product.available ? null : (
        <p className="text-xs leading-5 text-warning">La página se abre, pero ahora no se puede pedir.</p>
      )}
      <nav aria-label="Vista" className="mt-2 flex flex-wrap items-center gap-2">
        <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vista</span>
        <a
          href={path}
          target="_blank"
          rel="noreferrer"
          className="inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold text-ink hover:bg-subtle"
        >
          Abrir página
        </a>
        <button
          type="button"
          className="inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold text-ink hover:bg-subtle"
          aria-label={`Copiar enlace de ${product.title}`}
         
          onClick={copy}
        >
          {copied === "ok" ? "Enlace copiado" : "Copiar enlace"}
        </button>
      </nav>
      {copied === "ok" ? (
        <p role="status" className="mt-1 text-xs leading-5 text-accent-strong">
          Pégalo en el anuncio. No crea la campaña, no cambia el precio publicado y no es gasto.
        </p>
      ) : null}
      {copied === "fail" ? (
        <p role="alert" className="mt-1 text-xs leading-5 text-danger">
          No se pudo copiar. Selecciona el enlace y cópialo a mano. No cobra.
        </p>
      ) : null}
    </div>
  );
}

function ProductMarks({ product, inline = false }: { product: { published: boolean; available: boolean }; inline?: boolean }) {
  const mark = catalogMark(product);
  return (
    <span
      className={cx(
        "inline-flex shrink-0 rounded-[8px] px-2.5 py-1 text-xs font-semibold whitespace-nowrap",
        mark.tone === "on" && "bg-accent-tint text-accent-strong",
        mark.tone === "off" && "bg-subtle text-ink",
        mark.tone === "warn" && "bg-warning-tint text-warning",
        !inline && "mt-1",
      )}
    >
      {mark.label}
    </span>
  );
}

function catalogMark(product: { published: boolean; available: boolean }) {
  if (product.published && product.available) return { label: "En tienda", tone: "on" as const };
  if (product.published && !product.available) return { label: "Publicado no pedible", tone: "warn" as const };
  return { label: "Borrador", tone: "off" as const };
}

function CatalogDriftSheet({ text }: { text: string }) {
  const [copied, setCopied] = useState<"ok" | "fail" | null>(null);
  if (!text) return null;

  function copy() {
    const node = document.getElementById("catalogo-fichas-distintas");
    if (!(node instanceof HTMLTextAreaElement)) return;
    node.focus();
    node.select();
    let copiedByCommand = false;
    try {
      copiedByCommand = document.execCommand("copy");
    } catch {
      copiedByCommand = false;
    }
    if (copiedByCommand) {
      setCopied("ok");
      return;
    }
    void navigator.clipboard.writeText(text).then(
      () => setCopied("ok"),
      () => setCopied("fail"),
    );
  }

  return (
    <section className="mt-3" aria-labelledby="catalogo-fichas-distintas-titulo">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Copia</p>
      <h2 id="catalogo-fichas-distintas-titulo" className="mt-0.5 text-base font-bold">
        Fichas para copiar
      </h2>
      <p className="mt-0.5 text-xs leading-5 text-muted">
        El catálogo completo, no el filtro de la pantalla. Van el precio, el costo, el envío y las comisiones de hoy junto a lo guardado, y el número del pedido. Si sigue pendiente o está cancelado, no entra al margen ni a la utilidad. En incidencia no suma como venta confirmada. Devuelto, el total guardado no entra a la utilidad. En la ficha, un botón anota el costo en los que ya cuentan y otro en los que siguen fuera. Si aparece un margen, es el que quedaría en los que ya cuentan. Copiar esta lista no lo guarda ni cambia el total.
      </p>
      <div className="elevate-1 mt-2 rounded-[14px] border border-line bg-card px-3 py-2">
        <label className="text-sm font-semibold" htmlFor="catalogo-fichas-distintas">
          Texto de las fichas
          <textarea
            id="catalogo-fichas-distintas"
           
            readOnly
            rows={8}
            value={text}
            className="mt-1 min-h-32 w-full rounded-[10px] border border-line bg-canvas px-3 py-2 text-sm leading-5 font-normal text-ink focus:border-accent focus:shadow-[0_0_0_3px_rgba(37,199,165,0.12)] focus:outline-none"
          />
        </label>
        <nav aria-label="Consulta" className="mt-2 flex flex-wrap items-center gap-2">
          <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Consulta</span>
          <button
            type="button"
           
            className="inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold text-ink hover:bg-subtle"
            onClick={copy}
          >
            {copied === "ok" ? "Fichas copiadas" : "Copiar fichas"}
          </button>
        </nav>
        {copied === "ok" ? (
          <p role="status" className="mt-2 text-sm text-accent-strong">
            Listo para pegarlo a mano. No reescribe los pedidos. El total guardado no cambia.
          </p>
        ) : null}
        {copied === "fail" ? (
          <p role="alert" className="mt-2 text-sm font-semibold text-danger">
            No se pudo copiar. El texto queda seleccionado. No cobra. El total guardado no cambia.
          </p>
        ) : null}
      </div>
    </section>
  );
}

function SkuCostApply({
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
  const groups = skuCostGroups(lines, { cost: product.cost, shipping: product.shipping, commissions: product.commissions });
  const plan = skuCostGroupNote(groups);
  const outsideCopy = outsideCostCopyNote(lines, { cost: product.cost, shipping: product.shipping, commissions: product.commissions });
  const countedLabel = groups.counted.length === 1 ? "1 pedido que ya cuenta" : `${groups.counted.length} pedidos que ya cuentan`;
  const outsideLabel = groups.outside.length === 1 ? "1 pedido que sigue fuera" : `${groups.outside.length} pedidos que siguen fuera`;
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
            <Link
              key={number}
              href={orderFocusHref(number)}
              className="mr-2 font-semibold text-accent-strong"
            >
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

function FichaDriftNotice({
  lines,
  amounts,
}: {
  lines: StoredSkuLine[];
  amounts: { price: number | null; cost: number | null; shipping: number | null; commissions: number | null };
}) {
  const drift = fichaDrift(lines, amounts);
  const note = fichaDriftNote(drift, amounts.price);
  if (!note) return null;
  const numbers = [...new Set([...drift.priceNumbers, ...drift.costNumbers])];
  const hold = {
    pending: drift.pendingNumbers,
    cancel: drift.cancelNumbers,
    incidence: drift.incidenceNumbers,
    returned: drift.returnedNumbers,
  };
  return (
    <div className="mt-2 text-sm leading-5 text-warning">
      <p>{note}</p>
      {numbers.length > 0 ? (
        <p className="mt-1">
          {numbers.map((number) => (
            <Link
              key={number}
              href={orderFocusHref(number)}
              title={driftLinkTitle(number, hold)}
              className="mr-2 font-semibold text-accent-strong"
            >
              {number}
            </Link>
          ))}
        </p>
      ) : null}
    </div>
  );
}

export function ProductEditor({
  product,
  formAction,
  pending,
  error,
  storedLines = [],
  costPreview = "",
  canManageCommerce = false,
}: {
  product: CatalogProduct | null;
  formAction: (formData: FormData) => void;
  pending: boolean;
  error: string | null;
  storedLines?: StoredSkuLine[];
  costPreview?: string;
  canManageCommerce?: boolean;
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    panelRef.current?.scrollIntoView({ block: "start" });
  }, []);

  const [title, setTitle] = useState(product?.title ?? "");
  const [description, setDescription] = useState(product?.description ?? "");
  const [highlights, setHighlights] = useState(product?.highlights ?? "");
  const [answers, setAnswers] = useState(product?.answers ?? "");
  const [sku, setSku] = useState(product?.sku ?? "");
  const [externalRef, setExternalRef] = useState(product?.externalRef ?? "");
  const [category, setCategory] = useState(product?.category ?? "");
  const [variantsText, setVariantsText] = useState(product?.variants.join("\n") ?? "");
  const [sizeKind, setSizeKind] = useState(product?.sizeKind ?? "");
  const [published, setPublished] = useState(product?.published ?? false);
  const [unavailable, setUnavailable] = useState(product ? !product.available : false);
  const [amounts, setAmounts] = useState({
    price: product?.price.toString() ?? "",
    cost: product?.cost.toString() ?? "",
    shipping: product?.shipping.toString() ?? "",
    commissions: product?.commissions.toString() ?? "",
  });
  const imagesRef = useRef<HTMLInputElement>(null);
  const imagePickerRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLInputElement>(null);
  const videoPickerRef = useRef<HTMLInputElement>(null);
  const previewsRef = useRef<string[]>([]);
  const [pendingPreviews, setPendingPreviews] = useState<string[]>([]);
  const [videoPreview, setVideoPreview] = useState<string | null>(null);
  const [imageNote, setImageNote] = useState<string | null>(null);
  const [imageError, setImageError] = useState<string | null>(null);
  const [removed, setRemoved] = useState<string[]>([]);
  const [photoIndex, setPhotoIndex] = useState(0);
  const [clearVideo, setClearVideo] = useState(false);
  const videoUrlRef = useRef<string | null>(null);
  useEffect(() => {
    const previews = previewsRef;
    const videoUrl = videoUrlRef;
    return () => {
      for (const url of previews.current) URL.revokeObjectURL(url);
      if (videoUrl.current) URL.revokeObjectURL(videoUrl.current);
    };
  }, []);

  const savedImages = product?.assets.filter((asset) => asset.kind === "image") ?? [];
  const savedVideo = product?.assets.some((asset) => asset.kind === "video") ?? false;

  async function onPickImages(event: ChangeEvent<HTMLInputElement>) {
    const picked = [...(event.target.files ?? [])];
    event.target.value = "";
    if (picked.length === 0) return;
    const kept = savedImages.filter((asset) => !removed.includes(asset.id)).length;
    const queued = imagesRef.current?.files?.length ?? 0;
    if (kept + queued + picked.length > MAX_PRODUCT_IMAGES) {
      setImageError(`Puedes guardar hasta ${MAX_PRODUCT_IMAGES} fotos.`);
      return;
    }
    const prepared: File[] = [];
    let reduced = false;
    for (const file of picked) {
      const result = await prepareProductImage(file);
      if ("error" in result) {
        setImageError(result.error);
        return;
      }
      prepared.push(result.file);
      reduced = reduced || result.reduced;
    }
    const transfer = new DataTransfer();
    if (imagesRef.current?.files) {
      for (const file of imagesRef.current.files) transfer.items.add(file);
    }
    for (const file of prepared) transfer.items.add(file);
    if (imagesRef.current) imagesRef.current.files = transfer.files;
    const urls = prepared.map((file) => URL.createObjectURL(file));
    previewsRef.current.push(...urls);
    setPhotoIndex(savedImages.length + pendingPreviews.length);
    setPendingPreviews((current) => [...current, ...urls]);
    setImageError(null);
    setImageNote(savedMediaNote("fotos", reduced));
  }

  function onPickVideo(event: ChangeEvent<HTMLInputElement>) {
    const picked = event.target.files?.[0];
    event.target.value = "";
    if (!picked) return;
    if (picked.size > 8_000_000) {
      setImageError("El video puede pesar hasta 8 MB.");
      return;
    }
    if (picked.type && picked.type !== "video/mp4") {
      setImageError("El video tiene que ser MP4.");
      return;
    }
    const transfer = new DataTransfer();
    transfer.items.add(picked);
    if (videoRef.current) videoRef.current.files = transfer.files;
    if (videoUrlRef.current) URL.revokeObjectURL(videoUrlRef.current);
    const url = URL.createObjectURL(picked);
    videoUrlRef.current = url;
    setVideoPreview(url);
    setClearVideo(false);
    setImageError(null);
    setImageNote(savedMediaNote("video", false));
  }

  const price = parsePesos(amounts.price);
  const cost = parsePesos(amounts.cost);
  const shipping = parsePesos(amounts.shipping);
  const commissions = parsePesos(amounts.commissions);
  const amountsReady = price !== null && cost !== null && shipping !== null && commissions !== null;
  const margin = amountsReady ? productMargin({ price: price!, cost: cost!, shipping: shipping!, commissions: commissions! }) : null;
  const draftVariants = parseVariants(variantsText);
  const draftSizeKind = draftVariants.length > 0 ? sizeKind : "";
  const fieldsReady = Boolean(title.trim() && sku.trim() && amountsReady && (draftVariants.length === 0 || draftSizeKind));
  const unchanged = Boolean(
    product &&
      pendingPreviews.length === 0 &&
      !videoPreview &&
      removed.length === 0 &&
      !clearVideo &&
      title === product.title &&
      description === product.description &&
      highlights === product.highlights &&
      answers === product.answers &&
      sku === product.sku &&
      externalRef === product.externalRef &&
      category === product.category &&
      draftVariants.length === product.variants.length &&
      draftVariants.every((name, index) => name === product.variants[index]) &&
      draftSizeKind === (product.sizeKind ?? "") &&
      published === product.published &&
      unavailable === !product.available &&
      price === product.price &&
      cost === product.cost &&
      shipping === product.shipping &&
      commissions === product.commissions,
  );
  const canSave = fieldsReady && !unchanged;

  function savedMediaNote(kind: "fotos" | "video", reduced: boolean) {
    if (kind === "fotos" && reduced) return "Fotos listas (alguna se redujo). Guarda para aplicar.";
    return kind === "fotos" ? "Fotos listas. Guarda para aplicar." : "Video listo. Guarda para aplicar.";
  }
  const photoCount = savedImages.length + pendingPreviews.length;
  const shownPhoto = photoCount === 0 ? 0 : ((photoIndex % photoCount) + photoCount) % photoCount;

  return (
    <div ref={panelRef} className="scroll-mt-16">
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

      <form action={formAction} className="mt-3 space-y-2.5">
        {product ? <input type="hidden" name="id" value={product.id} /> : null}
        {product ? <input type="hidden" name="previousSku" value={product.sku} /> : null}

        <div className="elevate-1 rounded-[12px] border border-line bg-card px-3 py-2.5">
          <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Producto</p>
          <div className="mt-1.5 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            <div className="sm:col-span-2">
              <Field label="Nombre" htmlFor="title">
                <input
                  id="title"
                  name="title"
                  required
                  value={title}
                  maxLength={120}
                  className={inputClass}
                  onChange={(event) => setTitle(event.target.value)}
                />
              </Field>
            </div>
            <Field label="SKU" htmlFor="sku" hint={canManageCommerce ? undefined : "Solo propietario"}>
              <input
                id="sku"
                name="sku"
                required
                readOnly={!canManageCommerce}
                value={sku}
                autoCapitalize="characters"
                className={canManageCommerce ? inputClass : `${inputClass} bg-subtle`}
                onChange={(event) => setSku(event.target.value)}
              />
            </Field>
            <Field label="Categoría" htmlFor="category">
              <input
                id="category"
                name="category"
                value={category}
                maxLength={40}
                className={inputClass}
                onChange={(event) => setCategory(event.target.value)}
              />
            </Field>
            <Field label="Ref. proveedor" htmlFor="externalRef">
              <input
                id="externalRef"
                name="externalRef"
                value={externalRef}
                className={inputClass}
                onChange={(event) => setExternalRef(event.target.value)}
              />
            </Field>
            <div className="sm:col-span-2 lg:col-span-3">
              <Field label="Tallas o tamaños" htmlFor="variants" hint="Opcional · una por línea">
                <input
                  id="variants"
                  name="variants"
                  value={variantsText.replace(/\n/g, ", ")}
                  className={inputClass}
                  placeholder="S, M, L…"
                  onChange={(event) =>
                    setVariantsText(
                      event.target.value
                        .split(",")
                        .map((part) => part.trim())
                        .filter(Boolean)
                        .join("\n"),
                    )
                  }
                />
              </Field>
              {variantsText.trim() ? (
                <div className="mt-1 flex flex-wrap gap-3 text-[11px]">
                  <label className="inline-flex items-center gap-1.5">
                    <input type="radio" name="sizeKind" value="talla" checked={sizeKind === "talla"} onChange={() => setSizeKind("talla")} />
                    Tallas
                  </label>
                  <label className="inline-flex items-center gap-1.5">
                    <input type="radio" name="sizeKind" value="tamano" checked={sizeKind === "tamano"} onChange={() => setSizeKind("tamano")} />
                    Tamaños
                  </label>
                </div>
              ) : null}
            </div>
          </div>
          <div className="mt-2 grid gap-2 xl:grid-cols-2">
            <Field label="Descripción" htmlFor="description">
              <textarea
                id="description"
                name="description"
                rows={3}
                value={description}
                maxLength={2000}
                className={`${inputClass} h-auto min-h-[4rem] py-1.5`}
                onChange={(event) => setDescription(event.target.value)}
              />
            </Field>
            <Field label="Beneficios" htmlFor="highlights" hint="Una idea por línea">
              <textarea
                id="highlights"
                name="highlights"
                rows={3}
                value={highlights}
                maxLength={2000}
                className={`${inputClass} h-auto min-h-[4rem] py-1.5`}
                onChange={(event) => setHighlights(event.target.value)}
              />
            </Field>
          </div>
          <details className="mt-2 rounded-[8px] border border-line bg-canvas px-2.5 py-1.5">
            <summary className="cursor-pointer text-[11px] font-semibold text-ink">
              Respuestas para comprador / bot
            </summary>
            <div className="mt-1.5 pb-1">
              <Field label="P: pregunta · R: respuesta" htmlFor="answers">
                <textarea
                  id="answers"
                  name="answers"
                  rows={3}
                  value={answers}
                  maxLength={2000}
                  className={`${inputClass} h-auto min-h-[4rem] py-1.5`}
                  onChange={(event) => setAnswers(event.target.value)}
                />
              </Field>
              <AnswersBuyerPreview answers={answers} />
            </div>
          </details>
        </div>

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
            <MoneyField label="Precio" name="price" title="Precio de venta" value={amounts.price} readOnly={!canManageCommerce} onValue={(price) => setAmounts((current) => ({ ...current, price }))} />
            <MoneyField label="Costo" name="cost" title="Costo del producto" value={amounts.cost} readOnly={!canManageCommerce} onValue={(cost) => setAmounts((current) => ({ ...current, cost }))} />
            <MoneyField label="Envío" name="shipping" title="Envío estimado" value={amounts.shipping} readOnly={!canManageCommerce} onValue={(shipping) => setAmounts((current) => ({ ...current, shipping }))} />
            <MoneyField label="Comisiones" name="commissions" title="Comisiones estimadas" value={amounts.commissions} readOnly={!canManageCommerce} onValue={(commissions) => setAmounts((current) => ({ ...current, commissions }))} />
          </div>
          {margin !== null && margin < 0 ? (
            <p className="mt-1.5 text-[11px] text-warning">Margen negativo: revísalo antes de publicar.</p>
          ) : null}
          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1.5 border-t border-line pt-2 text-sm">
            {canManageCommerce ? (
              <label className="inline-flex items-center gap-2">
                <input type="checkbox" name="published" checked={published} className="h-4 w-4" onChange={(event) => setPublished(event.target.checked)} />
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

        <div className="elevate-1 rounded-[12px] border border-line bg-card px-3 py-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">
              Fotos · hasta {MAX_PRODUCT_IMAGES} · video MP4
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                className="inline-flex h-8 items-center rounded-[8px] border border-line bg-canvas px-2.5 text-[12px] font-semibold hover:bg-subtle"
                onClick={() => imagePickerRef.current?.click()}
              >
                Agregar fotos
              </button>
              <button
                type="button"
                className="inline-flex h-8 items-center rounded-[8px] border border-line bg-canvas px-2.5 text-[12px] font-semibold hover:bg-subtle"
                onClick={() => videoPickerRef.current?.click()}
              >
                {savedVideo || videoPreview ? "Cambiar video" : "Agregar video"}
              </button>
            </div>
          </div>
          <input
            ref={imagePickerRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp"
            multiple
            className="sr-only"
            onChange={onPickImages}
          />
          <input ref={imagesRef} name="images" type="file" multiple className="hidden" tabIndex={-1} aria-hidden="true" />
          <input ref={videoPickerRef} type="file" accept="video/mp4,.mp4" className="sr-only" onChange={onPickVideo} />
          <input ref={videoRef} name="video" type="file" accept="video/mp4,.mp4" className="hidden" tabIndex={-1} aria-hidden="true" />

          {savedImages.length === 0 && pendingPreviews.length === 0 ? (
            <p className="mt-2 text-[11px] text-muted">Sin fotos todavía.</p>
          ) : (
            <div className="mt-2">
              <PhotoCarousel
                slides={[
                  ...savedImages.map((asset) => ({
                    key: asset.id,
                    src: `/panel/imagen/${product?.sku}?m=${asset.id}`,
                    alt: "",
                  })),
                  ...pendingPreviews.map((url) => ({
                    key: url,
                    src: url,
                    alt: "Vista previa de una foto nueva",
                  })),
                ]}
                label="Fotos del producto"
                photoTitle="Foto del producto"
                moveTitle="Pasar foto"
                brokenNote="No se pudo cargar"
                frameClassName="h-[min(16rem,40vh)] w-full max-w-md"
                singleClassName="max-h-[16rem] w-full object-contain"
                roundedClassName="rounded-[10px]"
                index={shownPhoto}
                onIndexChange={setPhotoIndex}
              />
              {savedImages.map((asset) => (
                <label
                  key={asset.id}
                  className={savedImages[shownPhoto]?.id === asset.id ? "mt-1.5 flex items-center gap-2 text-[11px]" : "hidden"}
                >
                  <input
                    type="checkbox"
                    name="removeAsset"
                    value={asset.id}
                    checked={removed.includes(asset.id)}
                    className="h-3.5 w-3.5"
                    onChange={(event) =>
                      setRemoved((current) =>
                        event.target.checked ? [...current, asset.id] : current.filter((id) => id !== asset.id),
                      )
                    }
                  />
                  Quitar esta foto al guardar
                </label>
              ))}
            </div>
          )}

          {videoPreview || (savedVideo && !clearVideo) ? (
            <video
              src={videoPreview ?? `/panel/video/${product?.sku}`}
              controls
              className="mt-2 max-h-48 w-full max-w-md rounded-[10px] bg-canvas"
            />
          ) : null}
          {savedVideo ? (
            <label className="mt-1.5 flex items-center gap-2 text-[11px]">
              <input
                type="checkbox"
                name="clearVideo"
                checked={clearVideo}
                className="h-3.5 w-3.5"
                onChange={(event) => setClearVideo(event.target.checked)}
              />
              Quitar video al guardar
            </label>
          ) : null}
          {imageNote ? <p className="mt-1.5 text-[11px] text-ink">{imageNote}</p> : null}
          {imageError ? (
            <p role="alert" className="mt-1.5 text-[11px] font-medium text-danger">
              {imageError}
            </p>
          ) : null}
        </div>

        {error ? (
          <p role="alert" className="rounded-[10px] bg-danger-tint px-3 py-2 text-sm font-medium text-danger">
            {error}
          </p>
        ) : null}

        {product && product.history.length > 0 ? (
          <details className="elevate-1 rounded-[12px] border border-line bg-card px-3 py-2">
            <summary className="cursor-pointer text-[11px] font-semibold text-ink">
              Historial ({product.history.length})
            </summary>
            <ol className="mt-2">
              {[...product.history].reverse().map((entry) => {
                const entryMargin = entry.price - entry.cost - entry.shipping - entry.commissions;
                return (
                  <li key={entry.id} className="grid gap-0.5 border-t border-line py-1.5 text-[12px] sm:grid-cols-[6rem_minmax(0,1fr)_auto] sm:items-center sm:gap-3">
                    <span className="text-muted">{formatDay(entry.changedAt.slice(0, 10))}</span>
                    <span>
                      <span className="font-medium">{entry.summary}</span>
                      <span className="text-muted"> · {entry.actorName}</span>
                    </span>
                    <span className={cx("tabular-nums", entryMargin < 0 ? "text-warning" : "text-accent-strong")}>
                      {formatCop(entry.price)} · {formatCop(entryMargin)}
                    </span>
                  </li>
                );
              })}
            </ol>
          </details>
        ) : null}

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="submit"
            disabled={pending || !canSave}
            className={`inline-flex h-9 items-center justify-center rounded-[10px] bg-primary px-4 text-sm font-semibold text-on-dark hover:bg-primary-soft sm:min-w-48 ${
              pending ? "disabled:cursor-wait" : "disabled:cursor-not-allowed disabled:opacity-55"
            }`}
          >
            {pending ? "Guardando…" : "Guardar producto"}
          </button>
          {!canSave && !pending ? (
            <span className="text-[11px] text-muted">
              {!fieldsReady ? "Completa nombre, SKU y cifras." : "Sin cambios."}
            </span>
          ) : null}
        </div>
      </form>
    </div>
  );
}

function AnswersBuyerPreview({ answers }: { answers: string }) {
  const display = formatAnswersForDisplay(answers);
  if (!display.prose && display.pairs.length === 0) return null;

  return (
    <div className="mt-1.5 rounded-[8px] border border-line bg-canvas px-2 py-1.5">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vista comprador</p>
      {display.prose ? (
        <p className="mt-1 text-[11px] leading-snug whitespace-pre-line text-ink">{display.prose}</p>
      ) : null}
      {display.pairs.length > 0 ? (
        <ul className="mt-1 divide-y divide-line overflow-hidden rounded-[6px] border border-line bg-card">
          {display.pairs.map((pair) => (
            <li key={`${pair.question}-${pair.answer}`} className="px-2 py-1">
              <p className="text-[11px] font-bold text-ink">{pair.question}</p>
              <p className="text-[11px] leading-snug text-muted">{pair.answer}</p>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

function Field({
  label,
  htmlFor,
  hint,
  children,
}: {
  label: string;
  htmlFor: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <div className="min-w-0">
      <label htmlFor={htmlFor} className="mb-0.5 block text-[11px] font-semibold text-ink">
        {label}
      </label>
      {children}
      {hint ? <p className="mt-0.5 text-[10px] leading-tight text-muted">{hint}</p> : null}
    </div>
  );
}

function MoneyField({
  label,
  name,
  value,
  onValue,
  readOnly = false,
  title,
}: {
  label: string;
  name: string;
  value: string;
  onValue: (value: string) => void;
  readOnly?: boolean;
  title: string;
}) {
  return (
    <Field label={label} htmlFor={name}>
      <input
        id={name}
        name={name}
        title={title}
        inputMode="numeric"
        required
        readOnly={readOnly}
        value={value}
        onChange={(event) => onValue(event.target.value)}
        className={readOnly ? `${inputClass} bg-subtle` : inputClass}
      />
    </Field>
  );
}

const inputClass =
  "h-8 w-full rounded-[8px] border border-line bg-canvas px-2 text-[12px] text-ink focus:border-accent focus:shadow-[0_0_0_3px_rgba(37,199,165,0.12)] focus:outline-none";

export function ProductDangerZone({
  product,
  relatedOrderCount,
  canManageCommerce = false,
}: {
  product: CatalogProduct;
  relatedOrderCount: number;
  canManageCommerce?: boolean;
}) {
  const canDelete = relatedOrderCount === 0;
  const [deleteState, deleteAction, deletePending] = useActionState(deleteProductAction, lifecycleInitial);
  const [deactivateState, deactivateAction, deactivatePending] = useActionState(
    deactivateProductAction,
    lifecycleInitial,
  );
  const [confirmDelete, setConfirmDelete] = useState(false);

  return (
    <section className="elevate-1 mt-3 rounded-[14px] border border-line bg-card px-3 py-2" aria-labelledby="peligro-titulo">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Cuidado</p>
      <h2 id="peligro-titulo" className="mt-0.5 text-sm font-semibold">
        Eliminar o desactivar
      </h2>
      {canDelete && canManageCommerce ? (
        <p className="mt-1.5 max-w-2xl text-xs leading-5 text-muted">
          No hay pedidos con este SKU. Puedes eliminarlo del catálogo. Esto no se puede deshacer. No cobra ni confirma un pedido.
        </p>
      ) : canDelete ? (
        <p className="mt-1.5 max-w-2xl text-xs leading-5 text-muted">
          No hay pedidos con este SKU. Solo el propietario puede eliminarlo. Puedes marcarlo como no disponible. No cobra ni confirma un pedido.
        </p>
      ) : (
        <p className="mt-1.5 max-w-2xl text-xs leading-5 text-muted">
          Hay {relatedOrderCount === 1 ? "1 pedido" : `${relatedOrderCount} pedidos`} con este producto. No se puede
          eliminar; solo puedes marcarlo como no disponible para que no se pida. No cobra ni confirma un pedido.
        </p>
      )}

      {deleteState.error || deactivateState.error ? (
        <p role="alert" className="mt-2 text-sm font-semibold text-danger">
          {deleteState.error ?? deactivateState.error}
        </p>
      ) : null}
      {deactivateState.message ? (
        <p role="status" className="mt-2 text-sm font-semibold text-accent-strong">
          {deactivateState.message}
        </p>
      ) : null}

      {canDelete && canManageCommerce && confirmDelete ? (
        <p className="mt-2 text-sm font-semibold text-danger">¿Eliminar {product.title}?</p>
      ) : null}
      {!canDelete || !canManageCommerce ? (
        product.available ? (
          <p className="mt-2 max-w-2xl text-xs leading-5 text-muted">
            Marcarlo como no disponible no cambia el precio ni la publicación. No cobra.
            {product.published ? " Sigue publicado, pero no se puede pedir." : " Sigue sin publicar."}
          </p>
        ) : (
          <p className="mt-2 text-sm font-semibold text-muted">
            Ya está marcado como no disponible. No cambia el precio ni la publicación. No cobra.
          </p>
        )
      ) : null}

      <nav aria-label="Herramientas" className="mt-3 flex flex-wrap items-center gap-2">
        <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Herramientas</span>
        {canDelete && canManageCommerce ? (
          confirmDelete ? (
            <form action={deleteAction} className="contents">
              <input type="hidden" name="id" value={product.id} />
              <button
                type="submit"
                title="Eliminarlo quita la ficha. No cobra."
                disabled={deletePending}
                className={`inline-flex h-9 items-center justify-center rounded-[10px] bg-danger px-3 text-sm font-semibold text-on-dark ${
                  deletePending ? "cursor-wait opacity-70" : ""
                }`}
              >
                {deletePending ? "Eliminando…" : "Sí, eliminar"}
              </button>
              <button
                type="button"
                title="Cancelar no elimina el producto ni cobra."
                className="inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold"
                onClick={() => setConfirmDelete(false)}
              >
                Cancelar
              </button>
            </form>
          ) : (
            <button
              type="button"
              title="Todavía no elimina. No cobra."
              className="inline-flex h-9 items-center justify-center rounded-[10px] border border-danger bg-card px-3 text-sm font-semibold text-danger"
              onClick={() => setConfirmDelete(true)}
            >
              Eliminar producto
            </button>
          )
        ) : product.available ? (
          <form action={deactivateAction} className="contents">
            <input type="hidden" name="id" value={product.id} />
            <button
              type="submit"
              title="No cambia el precio ni la publicación. No cobra."
              disabled={deactivatePending}
              className={`inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold ${
                deactivatePending ? "cursor-wait opacity-70" : ""
              }`}
            >
              {deactivatePending ? "Guardando…" : "Marcar como no disponible"}
            </button>
          </form>
        ) : null}
      </nav>
    </section>
  );
}
