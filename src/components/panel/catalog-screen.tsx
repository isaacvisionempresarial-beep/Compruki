"use client";

import { useActionState, useMemo, useState } from "react";
import Link from "next/link";
import { productMargin, type CatalogProduct } from "@/lib/catalog";
import { campaignPath } from "@/lib/campaign";
import { formatCop, formatDay } from "@/lib/format";
import {
  catalogDriftText,
  fichaDrift,
  fichaDriftNote,
  orderFocusHref,
  pendingSizeHoldPhrase,
  pendingSizeHolds,
  outsideCostCopyNote,
  skuCostGroupNote,
  skuCostGroups,
  skuCostPreviewNote,
  storedSkuLines,
  type StoreOrder,
} from "@/lib/store-order";
import { cx } from "@/lib/cx";
import { usePanelQuery } from "@/components/panel/panel-shell";
import { ProductMarks, driftLinkTitle } from "@/components/panel/catalog-shared";
import {
  deactivateProductAction,
  deleteProductAction,
  type ProductLifecycleState,
} from "@/server/catalog-actions";

export { ProductEditor, ProductDangerZone } from "@/components/panel/product-editor";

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
      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Tienda</p>
          <h1 className="mt-0.5 text-[22px] leading-7 font-extrabold tracking-tight">Catálogo</h1>
          <p className="mt-0.5 text-xs text-muted">
            {products.length === 1 ? "1 ficha" : `${products.length} fichas`}
            {" · "}precio y margen de cada producto
            {!canManageCommerce ? " · alta solo propietario" : null}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {canManageCommerce ? (
            <Link
              href="/panel/catalogo/nuevo"
              className="inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold hover:bg-subtle"
            >
              Nuevo producto
            </Link>
          ) : null}
          <Link
            href="/panel/rentabilidad"
            className="inline-flex h-9 items-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold text-ink hover:bg-subtle"
          >
            Rentabilidad
          </Link>
          <button
            type="button"
            disabled
            title="Cuando Dropi esté autorizado"
            className="inline-flex h-9 cursor-not-allowed items-center justify-center rounded-[10px] bg-subtle px-3 text-sm font-semibold text-muted"
          >
            Importar Dropi
          </button>
        </div>
      </div>

      <div className="elevate-1 mt-3 rounded-[12px] border border-line bg-card px-3 py-2.5">
        <div className="flex flex-wrap gap-1.5" role="radiogroup" aria-label="Filtrar productos">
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
                  "min-h-8 rounded-[8px] px-2.5 text-[12px] font-semibold",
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
        <p className="mt-2 text-[11px] leading-4 text-warning">
          Hay fichas con precio o costo distinto al de algunos pedidos.
        </p>
      ) : null}
      <CatalogDriftSheet text={driftText} />

      {visible.length === 0 ? (
        <div className="elevate-1 mt-2 rounded-[12px] border border-line bg-card px-3 py-2">
          <p className="text-sm text-muted">
            {catalogEmptyMessage(products.length, searched.length, filter, query, canManageCommerce)}
          </p>
          {products.length === 0 && canManageCommerce ? (
            <Link
              href="/panel/catalogo/nuevo"
              className="mt-2 inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold text-ink hover:bg-subtle"
            >
              Nuevo producto
            </Link>
          ) : null}
        </div>
      ) : (
        <ul className="elevate-1 mt-2 divide-y divide-line overflow-hidden rounded-[12px] border border-line bg-card">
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
    <details className="elevate-1 mt-2 rounded-[12px] border border-line bg-card px-3 py-2">
      <summary id="catalogo-fichas-distintas-titulo" className="cursor-pointer text-[11px] font-semibold text-ink">
        Copiar fichas con otra cifra
      </summary>
      <label className="mt-2 block text-[11px] font-semibold" htmlFor="catalogo-fichas-distintas">
        Texto
        <textarea
          id="catalogo-fichas-distintas"
          readOnly
          rows={5}
          value={text}
          className="mt-1 min-h-24 w-full rounded-[8px] border border-line bg-canvas px-2.5 py-1.5 text-[12px] leading-5 font-normal text-ink focus:border-accent focus:outline-none"
        />
      </label>
      <button
        type="button"
        className="mt-2 inline-flex h-8 items-center justify-center rounded-[8px] border border-line bg-canvas px-2.5 text-[12px] font-semibold text-ink hover:bg-subtle"
        onClick={copy}
      >
        {copied === "ok" ? "Copiado" : "Copiar"}
      </button>
      {copied === "fail" ? (
        <p role="alert" className="mt-1 text-[11px] font-semibold text-danger">
          No se pudo copiar.
        </p>
      ) : null}
    </details>
  );
}

