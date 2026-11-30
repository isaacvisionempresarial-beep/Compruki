"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { AttentionSheet } from "@/components/panel/attention-sheet";
import { CloseSheet } from "@/components/panel/close-sheet";
import { usePanelQuery } from "@/components/panel/panel-shell";
import { CollectedPill, StatusPill } from "@/components/panel/status-pill";
import { phonesMatchLast10 } from "@/lib/crm-contacts";
import { cx } from "@/lib/cx";
import { STATUS_LABEL, STATUS_SEQUENCE, type OrderStatus } from "@/lib/demo-data";
import { formatCop, formatDay } from "@/lib/format";
import { usePanelSectionHash } from "@/lib/use-panel-section-hash";
import {
  awaitsDropiNumber,
  catalogCostQueueNote,
  collectedWithoutCost,
  confirmQueueNote,
  costQueueWarning,
  attentionQueues,
  attentionCostAside,
  dispatchQueueNote,
  dropiHandoffText,
  missingDepartmentNote,
  missingSizeNote,
  needsCatalogCost,
  needsBuyerNoteReview,
  needsCustomerNotice,
  needsClosedDropiNumber,
  needsIncidenceDropiNumber,
  needsDepartment,
  needsClosedDepartment,
  needsIncidenceReason,
  needsReturnReason,
  needsReturnFreight,
  prepareQueueNote,
  orderFocusHref,
  ordersInSpan,
  spanPhrase,
  dispatchSheetOrders,
  dispatchSheetText,
  type CloseBasis,
  type OrderSpan,
  accountHoldNote,
  costDrift,
  costDriftNote,
  priceDrift,
  orderPriceStayNote,
  attentionQueueOpensSync,
  attentionQueueOrderHref,
  syncSectionHref,
  readyToConfirm,
  readyToDispatch,
  readyToPrepare,
  orderCostCopyNote,
  periodCostShiftNote,
  summarizeStoreOrders,
  type CostGuide,
  type PriceGuide,
  type StoreOrder,
  type SizeGuide,
} from "@/lib/store-order";

export { OrderEditor } from "@/components/panel/order-editor";

const orderGrid = "md:grid-cols-[6.75rem_minmax(0,1.5fr)_8.75rem_12.5rem_4.25rem]";
const historyGrid = "md:grid-cols-[7rem_9rem_minmax(0,1fr)]";
const queueGrid = "md:grid-cols-[6.5rem_minmax(0,1.1fr)_minmax(0,1.35fr)_minmax(8.75rem,auto)]";

const ORDER_SPANS: Array<{ id: OrderSpan; label: string }> = [
  { id: "todo", label: "Todo" },
  { id: "hoy", label: "Hoy" },
  { id: "7d", label: "7 días" },
  { id: "30d", label: "30 días" },
];

export function OrdersScreen({
  orders,
  sizeGuides,
  priceGuides = [],
  costGuides = [],
  canManageOrderMoney = false,
  today,
}: {
  orders: StoreOrder[];
  sizeGuides: SizeGuide[];
  priceGuides?: PriceGuide[];
  costGuides?: CostGuide[];
  canManageOrderMoney?: boolean;
  today: string;
}) {
  const router = useRouter();
  const [status, setStatus] = useState<OrderStatus | "todos">("todos");
  const [span, setSpan] = useState<OrderSpan>("todo");
  const [basis, setBasis] = useState<CloseBasis>("creados");
  const query = usePanelQuery().trim().toLocaleLowerCase("es");
  const spanOrders = useMemo(() => ordersInSpan(orders, span, today, basis), [orders, span, today, basis]);
  const summary = useMemo(() => summarizeStoreOrders(spanOrders), [spanOrders]);
  const periodShift = useMemo(() => {
    const seen = new Set(spanOrders.map((order) => order.number));
    return periodCostShiftNote(spanOrders, costGuides, span === "todo" ? "" : "este período", span === "todo" ? [] : orders.filter((order) => !seen.has(order.number)));
  }, [costGuides, orders, span, spanOrders]);
  const searched = useMemo(() => spanOrders.filter((order) => matchesOrder(order, query, sizeGuides, priceGuides, costGuides)), [spanOrders, query, sizeGuides, priceGuides, costGuides]);
  const present = STATUS_SEQUENCE.filter((item) => spanOrders.some((order) => order.status === item));
  const visible = searched.filter((order) => status === "todos" || order.status === status);
  const work = workQueues(orders, sizeGuides, canManageOrderMoney, costGuides);

  useEffect(() => {
    function focusFromHash() {
      const prefix = "pedido-";
      const hash = window.location.hash.replace(/^#/, "");
      if (!hash.startsWith(prefix)) return;
      const number = decodeURIComponent(hash.slice(prefix.length));
      router.replace(orderFocusHref(number));
    }
    focusFromHash();
    window.addEventListener("hashchange", focusFromHash);
    return () => window.removeEventListener("hashchange", focusFromHash);
  }, [router]);

  usePanelSectionHash(["por-atender"]);

  return (
    <div className="mx-auto max-w-[1600px] pb-8">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Tienda</p>
      <h1 className="mt-0.5 text-[24px] leading-7 font-extrabold tracking-tight">Pedidos recibidos</h1>
      <p className="mt-0.5 text-sm text-muted">
        {span === "todo"
          ? "Tienda pública. Las cifras y la lista son de todos los pedidos. La cola Por atender tampoco se recorta. Dropi no está conectado."
          : basis === "movidos"
            ? `Tienda pública. Las cifras y la lista son pedidos con un movimiento en ${spanPhrase(span)}, aunque se hayan creado antes. El total guardado es el del pedido, no lo cobrado ese día. La cola Por atender no se recorta. Dropi no está conectado.`
            : `Tienda pública. Las cifras y la lista son de los creados en ${spanPhrase(span)}. La cola Por atender sigue con los que esperan, aunque sean de otro día. Dropi no está conectado.`}
      </p>
      <div className="elevate-1 mt-3 grid items-stretch gap-4 rounded-[14px] border border-line bg-card px-3 py-3 sm:grid-cols-2 sm:gap-x-6">
        <div className="flex min-w-0 flex-col">
          <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Período</p>
          <p className="mt-0.5 text-xs leading-5 text-muted">
            Cambia las cifras y la lista. Por atender no se recorta.
          </p>
          <div className="mt-3 flex flex-wrap gap-2 sm:mt-auto sm:pt-3" role="radiogroup" aria-label="Período de las cifras y la lista">
            {ORDER_SPANS.map((item) => (
              <StatusFilter
                key={item.id}
                label={item.label}
                count={ordersInSpan(orders, item.id, today, basis).length}
                selected={span === item.id}
                onSelect={() => setSpan(item.id)}
              />
            ))}
          </div>
        </div>
        <div className="flex min-w-0 flex-col">
          <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Fecha</p>
          <p className="mt-0.5 text-xs leading-5 text-muted">
            {span === "todo"
              ? "Con todos los pedidos no hace falta elegir fecha. El total guardado no cambia."
              : basis === "movidos"
                ? "Movidos mira el historial del pedido. El total guardado no es el dinero de ese día."
                : "Creados mira solo la fecha en que entró el pedido."}
          </p>
          {span === "todo" ? (
            <p className="mt-3 text-sm font-semibold sm:mt-auto sm:pt-3">Todos los pedidos</p>
          ) : (
            <div className="mt-3 flex flex-wrap gap-2 sm:mt-auto sm:pt-3" role="radiogroup" aria-label="Qué fecha usa el período">
              <StatusFilter label="Creados" count={ordersInSpan(orders, span, today, "creados").length} selected={basis === "creados"} onSelect={() => setBasis("creados")} />
              <StatusFilter label="Movidos" count={ordersInSpan(orders, span, today, "movidos").length} selected={basis === "movidos"} onSelect={() => setBasis("movidos")} />
            </div>
          )}
        </div>
      </div>
      <p className="mt-2 text-xs leading-5 text-muted">
        Dropi no está conectado. El número se anota en Sincronización. El total guardado no cambia.
      </p>
      <nav aria-label="Vista" className="mt-3 flex flex-wrap items-center gap-2">
        <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vista</span>
        <Link href={syncSectionHref("sync-crear")} className="inline-flex h-9 items-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold text-ink hover:bg-subtle">
          Abrir sincronización
        </Link>
      </nav>

      <section className="mt-5" aria-labelledby="cifras-periodo">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Cuenta</p>
      <h2 id="cifras-periodo" className="mt-0.5 text-base font-bold">Cifras del período</h2>
      <p className="mt-0.5 text-xs leading-5 text-muted">
        Siguen el período de arriba. Buscar o filtrar por estado solo cambia la lista de abajo. No cobra ni cambia el total guardado.
      </p>
      <dl className="grid grid-cols-2 gap-3 lg:grid-cols-3">
        <SummaryCard label="Registrados" value={formatCop(summary.registered.amount)} detail={`${countLabel(summary.registered.count)}. Total guardado.`} numbers={summary.registered.numbers} />
        <SummaryCard label="Confirmados" value={formatCop(summary.confirmed.amount)} detail={`${countLabel(summary.confirmed.count)}. Total guardado.`} numbers={summary.confirmed.numbers} />
        <SummaryCard label="Entregados" value={formatCop(summary.delivered.amount)} detail={`${countLabel(summary.delivered.count)}. Total guardado.`} numbers={summary.delivered.numbers} />
        <SummaryCard label="Cobrados" value={formatCop(summary.collected.amount)} detail={`${countLabel(summary.collected.count)}. Total guardado. No es la utilidad.`} numbers={summary.collected.numbers} />
        <SummaryCard label="Devueltos" value={formatCop(summary.returned.amount)} detail={`${countLabel(summary.returned.count)}. Total guardado. No entra a la utilidad.`} numbers={summary.returned.numbers} />
        <SummaryCard
          label="Margen estimado"
          value={formatCop(summary.estimatedMargin.amount)}
          detail="Solo ventas confirmadas, sin incidencia. No es el total guardado."
          numbers={summary.estimatedMargin.numbers}
          extra={
            summary.estimatedMargin.missingNumbers.length > 0 ? (
              <span className="text-xs leading-5 text-muted">
                No suman (sin costo):{" "}
                <OrderLinks numbers={summary.estimatedMargin.missingNumbers} lead=":" />
              </span>
            ) : null
          }
        />
        <SummaryCard
          label="Utilidad realizada"
          value={formatCop(summary.realized.amount)}
          detail={realizedDetail(summary)}
          numbers={summary.realized.numbers}
          extra={
            <span className="space-y-1 text-xs leading-5 text-muted">
              {summary.realized.missingNumbers.length > 0 ? (
                <span className="block">
                  Cobrado sin costo: <OrderLinks numbers={summary.realized.missingNumbers} lead=":" />
                </span>
              ) : null}
              {summary.returnFreight > 0 ? (
                <span className="block">
                  Flete devolución {formatCop(summary.returnFreight)}
                  <OrderLinks numbers={summary.returnFreightNumbers} lead="de" />
                </span>
              ) : null}
              {summary.collectionCost > 0 ? (
                <span className="block">
                  Recaudo real {formatCop(summary.collectionCost)}
                  <OrderLinks numbers={summary.collectionCostNumbers} lead="de" />
                </span>
              ) : null}
            </span>
          }
        />
      </dl>
      {periodShift ? <p className="mt-3 text-sm leading-5">{periodShift}</p> : null}
      <CloseSheet orders={spanOrders} rest={orders.filter((order) => !spanOrders.some((shown) => shown.number === order.number))} period={span} basis={basis} guides={sizeGuides} priceGuides={priceGuides} costGuides={costGuides} fieldId="cierre-pedidos" />
      </section>
      <section className="mt-5" aria-labelledby="por-atender">
        <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Cola</p>
        <h2 id="por-atender" className="mt-0.5 scroll-mt-24 text-base font-bold">
          Por atender
        </h2>
        <p className="mt-0.5 text-xs leading-5 text-muted">
          Cada pedido sale una sola vez, en su siguiente paso. Ábrelo para completar el dato o la herramienta.
          {canManageOrderMoney
            ? " Ahí se confirma, se anota la entrega, el despacho y el cobro."
            : " Si puedes hacer algo, ese es el paso. El flete, el costo y el cobro quedan después y los guarda el propietario."}
        </p>
        {work.length === 0 ? (
          <div className="elevate-1 mt-2 rounded-[14px] border border-line bg-card px-3 py-2">
            <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vacío</p>
            <p className="mt-0.5 text-sm text-muted">No hay pedidos esperando un dato o una herramienta.</p>
          </div>
        ) : (
          <div className="mt-2">
            {work.map((queue) => (
              <section key={queue.id} className="mt-3 first:mt-0" aria-labelledby={queue.id}>
                <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Paso</p>
                <h3 id={queue.id} className="mt-0.5 text-sm font-semibold">
                  {queue.title} ({queue.rows.length})
                </h3>
                <p className="mt-0.5 text-xs leading-5 text-muted">{queue.hint}</p>
                <div className="elevate-1 mt-2 overflow-hidden rounded-[14px] border border-line bg-card">
                  <div
                    className={cx(
                      "hidden items-end gap-4 border-b border-line bg-canvas px-3 py-2 text-[11px] font-semibold tracking-[0.08em] text-muted uppercase md:grid",
                      queueGrid,
                    )}
                  >
                    <span>Pedido</span>
                    <span>Cliente</span>
                    <span>Siguiente paso</span>
                    <span className="whitespace-nowrap">Herramienta</span>
                  </div>
                  <ul className="divide-y divide-line">
                    {queue.rows.map((row) => (
                      <li key={row.order.id}>
                        <a
                          href={attentionQueueOrderHref(queue.id, row.order.number)}
                          title={
                            attentionQueueOpensSync(queue.id)
                              ? " El total guardado no cambia."
                              : ""
                          }
                          className={cx("grid items-start gap-3 px-3 py-2 text-sm hover:bg-canvas md:gap-4", queueGrid)}
                        >
                          <span>
                            <span className="text-sm font-bold">{row.order.number}</span>
                            <span className="mt-1 block text-xs text-muted">{formatDay(row.order.createdAt.slice(0, 10))}</span>
                          </span>
                          <span className="min-w-0">
                            <span className="block font-semibold">{row.order.customerName}</span>
                            <span className="mt-1 block text-xs text-muted">
                              {row.order.city}
                              {row.order.department ? ` · ${row.order.department}` : ""}
                            </span>
                          </span>
                          <span className="min-w-0 leading-5">
                            <span className="mb-1 block text-[10px] font-bold tracking-[0.08em] text-muted uppercase md:hidden">
                              Siguiente paso
                            </span>
                            <span className="font-semibold text-warning">{row.note}</span>
                            {row.also.length > 0 ? (
                              <span className="mt-1 block text-xs text-muted">También: {row.also.join(", ")}</span>
                            ) : null}
                            {attentionCostAside(row.note, row.order, costGuides, canManageOrderMoney) ? (
                              <span className="mt-1 block text-xs leading-5 text-muted">
                                {attentionCostAside(row.note, row.order, costGuides, canManageOrderMoney)}
                              </span>
                            ) : null}
                            {orderPriceStayNote(row.order, priceGuides) ? (
                              <span className="mt-1 block text-xs leading-5 text-warning">{orderPriceStayNote(row.order, priceGuides)}</span>
                            ) : null}
                          </span>
                          <span className="whitespace-nowrap font-semibold text-primary md:pt-0.5">{row.cta}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>
            ))}
          </div>
        )}
        <AttentionSheet orders={orders} guides={sizeGuides} priceGuides={priceGuides} costGuides={costGuides} canManageOrderMoney={canManageOrderMoney} />
      </section>
      {orders.length === 0 ? (
        <div className="elevate-1 mt-3 rounded-[14px] border border-line bg-card px-3 py-2">
          <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vacío</p>
          <p className="mt-0.5 text-sm text-muted">Todavía no entra ningún pedido de la tienda.</p>
        </div>
      ) : (
        <>
          <DispatchSheet orders={spanOrders} moved={span !== "todo" && basis === "movidos"} />
          <section className="mt-5" aria-labelledby="lista-pedidos">
          <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Lista</p>
          <h2 id="lista-pedidos" className="mt-0.5 text-base font-bold">
            {span === "todo" ? "Todos los pedidos" : basis === "movidos" ? `Movidos ${spanPhrase(span)}` : `Creados ${spanPhrase(span)}`}
          </h2>
          <p className="mt-0.5 text-xs leading-5 text-muted">
            Buscar o filtrar solo cambia esta lista. En cada pedido se abre la ficha. No cobra ni cambia el total guardado.
          </p>
          <div className="elevate-1 mt-3 rounded-[14px] border border-line bg-card px-3 py-3">
          <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Estado</p>
          <div className="mt-3 flex flex-wrap gap-2" role="radiogroup" aria-label="Filtrar por estado">
            <StatusFilter
              label="Todos"
              count={searched.length}
              selected={status === "todos"}
              onSelect={() => setStatus("todos")}
            />
            {present.map((item) => (
              <StatusFilter
                key={item}
                label={STATUS_LABEL[item]}
                count={searched.filter((order) => order.status === item).length}
                selected={status === item}
                onSelect={() => setStatus(item)}
              />
            ))}
          </div>
          </div>
          {visible.length === 0 ? (
            <div className="elevate-1 mt-3 rounded-[14px] border border-line bg-card px-3 py-2">
              <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vacío</p>
              <p className="mt-0.5 text-sm text-muted">{emptyListMessage(query, status, span)}</p>
            </div>
          ) : (
        <div className="elevate-1 mt-3 overflow-hidden rounded-[14px] border border-line bg-card">
          <div className={cx("hidden items-end gap-4 border-b border-line bg-canvas px-3 py-2 text-[11px] font-semibold tracking-[0.08em] text-muted uppercase md:grid", orderGrid)}>
            <span>Pedido</span>
            <span>Cliente</span>
            <span className="text-right">Total guardado</span>
            <span>Estado</span>
            <span>Abrir</span>
          </div>
          <ul className="divide-y divide-line">
          {visible.map((order) => {
            const notes = rowWarnings(order, sizeGuides, canManageOrderMoney);
            const drift = orderPriceStayNote(order, priceGuides);
            const costNote = costDriftNote(costDrift(order, costGuides));
            const copyNote = orderCostCopyNote(order, costGuides);
            const hold = drift || costNote ? accountHoldNote(order.status) : "";
            return (
              <li key={order.id}>
                <a href={orderFocusHref(order.number)} className={cx("grid items-start gap-3 px-3 py-2 hover:bg-canvas md:gap-4", orderGrid)}>
                  <span>
                    <span className="text-sm font-bold">{order.number}</span>
                    <span className="mt-1 block text-xs text-muted">{formatDay(order.createdAt.slice(0, 10))}</span>
                  </span>
                  <span className="min-w-0">
                    <span className="block font-semibold">{order.customerName}</span>
                    <span className="mt-1 block text-xs text-muted">
                      {order.city}
                      {order.department ? ` · ${order.department}` : ""}
                    </span>
                    {notes.map((note) => (
                      <span key={note} className="mt-2 block text-sm leading-5 text-warning">{note}</span>
                    ))}
                    {drift ? <span className="mt-2 block text-sm leading-5 text-warning">{drift}</span> : null}
                    {costNote ? <span className="mt-2 block text-sm leading-5 text-warning">{costNote}</span> : null}
                    {copyNote ? <span className="mt-1 block text-sm leading-5">{copyNote}</span> : null}
                    {hold ? <span className="mt-2 block text-sm leading-5 text-warning">{hold}</span> : null}
                  </span>
                  <span className="text-sm font-semibold tabular-nums md:pt-0.5 md:text-right">
                    <span className="mb-1 block text-[10px] font-bold tracking-[0.08em] text-muted uppercase md:hidden">Total guardado</span>
                    {formatCop(order.total)}
                  </span>
                  <span className="md:pt-0.5">
                    <span className="mb-1 block text-[10px] font-bold tracking-[0.08em] text-muted uppercase md:hidden">Estado</span>
                    <span className="inline-flex flex-wrap items-center gap-1.5">
                      <StatusPill status={order.status} />
                      {order.collected ? <CollectedPill /> : null}
                    </span>
                  </span>
                  <span className="text-sm font-semibold text-primary md:pt-0.5">Abrir</span>
                </a>
              </li>
            );
          })}
          </ul>
        </div>
          )}
          </section>
        </>
      )}
    </div>
  );
}

function StatusFilter({
  label,
  count,
  selected,
  onSelect,
}: {
  label: string;
  count: number;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      className={cx(
        "min-h-9 rounded-[10px] px-2.5 text-sm font-semibold",
        selected ? "bg-primary text-on-dark" : "border border-line bg-card text-muted",
      )}
      onClick={onSelect}
    >
      {label}
      <span className="ml-1 tabular-nums">{count}</span>
    </button>
  );
}

function matchesOrder(order: StoreOrder, query: string, guides: SizeGuide[], priceGuides: PriceGuide[] = [], costGuides: CostGuide[] = []) {
  if (!query) return true;
  if (phonesMatchLast10(order.phone, query)) return true;
  return [orderPriceStayNote(order, priceGuides), costDriftNote(costDrift(order, costGuides)), orderCostCopyNote(order, costGuides), priceDrift(order, priceGuides).length > 0 || costDrift(order, costGuides).length > 0 ? accountHoldNote(order.status) : "", order.number, order.customerName, order.city, order.department ?? "", order.phone, order.document ?? "", order.address, order.reference, order.providerRef ?? "", order.internalNote ?? "", order.customerReason ?? "", order.buyerNote ?? "", order.customerNotifiedAt ? "avisé" : "", order.buyerNoteSeenAt ? "leí aviso" : "", order.campaignEntry ? "campaña" : "", awaitsDropiNumber(order) || needsClosedDropiNumber(order) || needsIncidenceDropiNumber(order) ? "dropi" : "", needsDepartment(order) || needsClosedDepartment(order) ? "departamento" : "", missingSizeNote(order, guides), catalogCostQueueNote(order), collectedWithoutCost(order) ? "utilidad" : "", needsBuyerNoteReview(order) ? "aviso comprador cliente" : "", needsCustomerNotice(order) ? "avisar aviso" : "", needsIncidenceReason(order) ? "motivo incidencia" : "", needsReturnReason(order) ? "motivo devolución" : "", needsReturnFreight(order) ? "flete devolución" : "", readyToConfirm(order, guides) ? "confirmar" : "", readyToPrepare(order) ? "preparación preparar" : "", readyToDispatch(order) ? "despacho preparación" : "", ...order.lines.flatMap((line) => [line.title, line.sku, line.variant ?? ""])].some(
    (value) => value.toLocaleLowerCase("es").includes(query),
  );
}

function emptyListMessage(query: string, status: OrderStatus | "todos", span: OrderSpan) {
  if (query && status !== "todos") return "Ningún pedido de ese estado coincide con la búsqueda.";
  if (query) return "Ningún pedido coincide con la búsqueda.";
  if (span !== "todo" && status === "todos") return "No hay pedidos en este período. La cola Por atender no cambia.";
  return "No hay pedidos en este estado.";
}

function DispatchSheet({ orders, moved }: { orders: StoreOrder[]; moved: boolean }) {
  const rows = dispatchSheetOrders(orders);
  const text = dispatchSheetText(rows);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [failedId, setFailedId] = useState<string | null>(null);
  const [showAll, setShowAll] = useState(false);

  async function copy(id: string, value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      setFailedId(null);
    } catch {
      setCopiedId(null);
      setFailedId(id);
    }
  }

  return (
    <section className="mt-5" aria-labelledby="hoja-despacho-titulo">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Despacho</p>
      <h2 id="hoja-despacho-titulo" className="mt-0.5 text-base font-bold">
        Datos para Dropi ({rows.length})
      </h2>
      <p className="mt-0.5 text-xs leading-5 text-muted">
        {moved
          ? "Confirmados, en preparación o en despacho movidos en este período. Copia un pedido (nombre, celular, dirección) para pegarlo en Dropi a mano."
          : "Confirmados, en preparación o en despacho de este período. Copia un pedido para pegarlo en Dropi a mano."}{" "}
        No crea el pedido en Dropi ni cambia el total guardado.
      </p>
      {rows.length === 0 ? (
        <div className="elevate-1 mt-2 rounded-[14px] border border-line bg-card px-3 py-2">
          <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vacío</p>
          <p className="mt-0.5 text-sm text-muted">
            En este período no hay pedidos en curso para copiar. Los pendientes siguen en Por atender.
          </p>
        </div>
      ) : (
        <div className="mt-2 space-y-2">
          <ul className="space-y-2">
            {rows.map((order) => {
              const handoff = dropiHandoffText(order);
              return (
                <li key={order.id} className="elevate-1 rounded-[14px] border border-line bg-card px-3 py-2.5">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-sm font-bold">{order.number}</p>
                      <p className="mt-0.5 text-sm font-semibold">{order.customerName}</p>
                      <p className="mt-0.5 text-xs text-muted">
                        {order.phone}
                        {" · "}
                        {[order.city, order.department].filter(Boolean).join(" · ")}
                      </p>
                      <p className="mt-1 text-xs leading-5 text-muted">
                        {order.address}
                        {order.reference ? ` · ${order.reference}` : ""}
                      </p>
                    </div>
                    <div className="flex shrink-0 flex-wrap gap-2">
                      <Link
                        href={orderFocusHref(order.number)}
                        className="inline-flex h-9 items-center rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold hover:bg-subtle"
                      >
                        Abrir
                      </Link>
                      {order.phone ? (
                        <Link
                          href={`/panel/inbox?phone=${encodeURIComponent(order.phone)}&name=${encodeURIComponent(order.customerName || "")}`}
                          className="inline-flex h-9 items-center rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold hover:bg-subtle"
                        >
                          Inbox
                        </Link>
                      ) : null}
                      <button
                        type="button"
                        title="Copia datos de este pedido para Dropi. No crea el pedido."
                        className="inline-flex h-9 items-center rounded-[10px] bg-primary px-3 text-sm font-semibold text-on-dark"
                        onClick={() => void copy(order.id, handoff)}
                      >
                        {copiedId === order.id ? "Copiado" : "Copiar este"}
                      </button>
                    </div>
                  </div>
                  {failedId === order.id ? (
                    <p role="alert" className="mt-2 text-sm font-semibold text-danger">
                      No se pudo copiar. Intenta de nuevo.
                    </p>
                  ) : null}
                </li>
              );
            })}
          </ul>
          <div className="elevate-1 rounded-[14px] border border-dashed border-line bg-card px-3 py-2.5">
            <p className="text-sm font-semibold">¿Pegar todos juntos?</p>
            <p className="mt-0.5 text-xs leading-5 text-muted">
              Opcional. Con muchos pedidos es más claro copiar uno por uno.
            </p>
            <nav aria-label="Hoja completa" className="mt-2 flex flex-wrap items-center gap-2">
              <button
                type="button"
                className="inline-flex h-9 items-center rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold hover:bg-subtle"
                onClick={() => void copy("all", text)}
              >
                {copiedId === "all" ? "Hoja completa copiada" : "Copiar todos"}
              </button>
              <button
                type="button"
                className="inline-flex h-9 items-center rounded-[10px] px-3 text-sm font-semibold text-muted underline-offset-2 hover:underline"
                onClick={() => setShowAll((value) => !value)}
              >
                {showAll ? "Ocultar texto" : "Ver texto completo"}
              </button>
            </nav>
            {showAll ? (
              <textarea
                id="hoja-despacho"
                readOnly
                rows={8}
                value={text}
                title="Leerlo no envía el pedido ni cobra. El total guardado no cambia."
                className="mt-2 min-h-32 w-full rounded-[10px] border border-line bg-canvas px-3 py-2 text-sm leading-5 text-ink focus:border-accent focus:outline-none"
              />
            ) : null}
            {failedId === "all" ? (
              <p role="alert" className="mt-2 text-sm font-semibold text-danger">
                No se pudo copiar. Intenta de nuevo.
              </p>
            ) : null}
          </div>
        </div>
      )}
    </section>
  );
}

function workQueues(orders: StoreOrder[], guides: SizeGuide[], canManageOrderMoney: boolean, costGuides: CostGuide[] = []) {
  return attentionQueues(orders, guides, canManageOrderMoney, costGuides);
}

function rowWarnings(order: StoreOrder, guides: SizeGuide[], canManageOrderMoney = true) {
  const notes: string[] = [];
  const confirm = confirmQueueNote(order, guides);
  if (confirm) notes.push(confirm);
  const size = missingSizeNote(order, guides);
  if (size) notes.push(size);
  if (needsIncidenceReason(order)) notes.push("Falta el motivo de la incidencia. El total guardado no cambia.");
  if (needsReturnReason(order)) notes.push("Falta el motivo de la devolución. El total guardado no cambia.");
  if (needsReturnFreight(order)) {
    notes.push(
      canManageOrderMoney
        ? "Falta el flete de la devolución. El total guardado no cambia."
        : "Falta el flete de la devolución. Lo anota el propietario. El total guardado no cambia.",
    );
  }
  const department = missingDepartmentNote(order);
  if (department && !confirm) notes.push(department);
  if (readyToPrepare(order)) notes.push(prepareQueueNote(order));
  if (readyToDispatch(order)) notes.push(dispatchQueueNote(order));
  if (needsCustomerNotice(order)) notes.push("Falta avisarle al cliente. El total guardado no cambia.");
  if (needsCatalogCost(order) && notes.length < 2) {
    notes.push(canManageOrderMoney ? costQueueWarning(order) : "Falta el costo en el pedido. Lo copia el propietario. El total guardado no cambia.");
  }
  return notes.slice(0, 2);
}

function realizedDetail(summary: ReturnType<typeof summarizeStoreOrders>) {
  const notes: string[] = [];
  if (summary.returnFreight > 0) notes.push(`resta ${formatCop(summary.returnFreight)} de flete de devolución`);
  if (summary.collectionCost > 0) {
    notes.push(`usa ${formatCop(summary.collectionCost)} de recaudo real en lugar de las comisiones estimadas`);
  }
  if (notes.length === 0) return "Entregado y cobrado, menos fletes de devolución anotados. No es el total guardado.";
  return `Ya ${notes.join(" y ")}. No es el total guardado.`;
}

function countLabel(count: number) {
  return count === 1 ? "1 pedido" : `${count} pedidos`;
}

function SummaryCard({
  label,
  value,
  detail,
  numbers = [],
  extra,
}: {
  label: string;
  value: string;
  detail: string;
  numbers?: string[];
  extra?: ReactNode;
}) {
  return (
    <div className="elevate-1 rounded-[14px] border border-line bg-card px-3 py-2">
      <dt className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">{label}</dt>
      <dd className="mt-1 text-lg font-extrabold tabular-nums">{value}</dd>
      <dd className="mt-0.5 text-xs leading-5 text-muted">{detail}</dd>
      {numbers.length > 0 ? (
        <dd>
          <ul className="mt-2 flex flex-wrap gap-x-3 gap-y-1">
            {numbers.map((number) => (
              <li key={number}>
                <Link href={orderFocusHref(number)} className="text-sm font-semibold text-accent-strong">
                  {number}
                </Link>
              </li>
            ))}
          </ul>
        </dd>
      ) : null}
      {extra ? <dd className="mt-2">{extra}</dd> : null}
    </div>
  );
}

function OrderLinks({ numbers, lead }: { numbers: string[]; lead: "de" | ":" }) {
  if (numbers.length === 0) return null;
  return (
    <>
      {lead === "de" ? " de " : ": "}
      {numbers.map((number, index) => (
        <span key={number}>
          {index === 0 ? "" : index === numbers.length - 1 ? " y " : ", "}
          <Link href={orderFocusHref(number)} className="font-semibold text-accent-strong">
            {number}
          </Link>
        </span>
      ))}
    </>
  );
}

