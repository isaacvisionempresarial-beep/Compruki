"use client";

import Link from "next/link";
import { AttentionSheet } from "@/components/panel/attention-sheet";
import { CollectedPill, StatusPill } from "@/components/panel/status-pill";
import { formatCop, formatDay } from "@/lib/format";
import {
  accountHoldNote,
  attentionCostAside,
  costDrift,
  costDriftNote,
  lineName,
  orderCostCopyNote,
  orderFocusHref,
  orderPriceStayNote,
  samePhoneMatches,
  type CostGuide,
  type PriceGuide,
  type SizeGuide,
  type StoreOrder,
} from "@/lib/store-order";

type WaitingRow = {
  queueTitle: string;
  note: string;
  cta: string;
  also: string[];
  order: StoreOrder;
};

export function DashboardAttentionSection({
  waiting,
  attentionEmpty,
  storeOrders,
  sizeGuides,
  priceGuides,
  costGuides,
  canManageOrderMoney,
}: {
  waiting: WaitingRow[];
  attentionEmpty: boolean;
  storeOrders: StoreOrder[];
  sizeGuides: SizeGuide[];
  priceGuides: PriceGuide[];
  costGuides: CostGuide[];
  canManageOrderMoney: boolean;
}) {
  return (
    <section className="mt-4" aria-labelledby="por-atender">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Cola</p>
          <h2 id="por-atender" className="mt-0.5 text-base font-bold">
            Por atender ({waiting.length})
          </h2>
        </div>
        <p className="max-w-xl text-xs text-muted">
          {canManageOrderMoney
            ? "Misma cola que Pedidos. No se recorta por período. Copiarla no envía."
            : "Misma cola que Pedidos. Flete y costo los guarda el propietario. No se recorta por período."}
        </p>
      </div>
      {waiting.length === 0 ? (
        <div className="elevate-1 mt-2 rounded-[12px] border border-line bg-card px-3 py-2">
          <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vacío</p>
          <p className="mt-0.5 text-sm text-muted">
            {attentionEmpty
              ? "No hay pedidos esperando un dato o una herramienta."
              : "Ningún pedido de la cola coincide con la búsqueda."}
          </p>
        </div>
      ) : (
        <ul className="elevate-1 mt-2 divide-y divide-line overflow-hidden rounded-[12px] border border-line bg-card">
          {waiting.map((row) => {
            const order = row.order;
            const phoneCount = samePhoneMatches(order, storeOrders).length;
            const place = [order.city, order.department].filter(Boolean).join(" · ");
            const products = order.lines.map((line) => `${line.quantity} × ${lineName(line)}`).join(", ");
            const driftNote = orderPriceStayNote(order, priceGuides);
            const costNote = costDriftNote(costDrift(order, costGuides));
            const copyNote = orderCostCopyNote(order, costGuides);
            const costAside = attentionCostAside(row.note, order, costGuides, canManageOrderMoney);
            const hold = driftNote || costNote ? accountHoldNote(order.status) : "";
            const meta = [
              place,
              products,
              order.campaignEntry ? "Campaña" : "",
              phoneCount === 1 ? "mismo celular en otro" : phoneCount > 1 ? `mismo celular en ${phoneCount} más` : "",
              row.also.length > 0 ? `También: ${row.also.join(", ")}` : "",
            ]
              .filter(Boolean)
              .join(" · ");
            return (
              <li key={order.id}>
                <Link
                  href={orderFocusHref(order.number)}
                  className="flex flex-col gap-2 px-3 py-2 hover:bg-canvas sm:flex-row sm:items-center sm:gap-3"
                >
                  <span className="w-[4.75rem] shrink-0">
                    <span className="block text-sm font-bold">{order.number}</span>
                    <span className="block text-xs text-muted">{formatDay(order.createdAt.slice(0, 10))}</span>
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-semibold">{order.customerName}</span>
                    <span className="mt-0.5 block truncate text-xs text-muted" title={meta}>
                      {meta}
                    </span>
                    <span className="mt-0.5 block text-[10px] font-bold tracking-[0.08em] text-muted uppercase">
                      {row.queueTitle}
                    </span>
                    <span className="block truncate text-sm font-semibold text-warning" title={row.note}>
                      {row.note}
                    </span>
                    {driftNote ? (
                      <span className="mt-0.5 block text-xs leading-5 text-warning" title={driftNote}>
                        {driftNote}
                      </span>
                    ) : null}
                    {costNote ? (
                      <span className="mt-0.5 block text-xs leading-5 text-warning" title={costNote}>
                        {costNote}
                      </span>
                    ) : null}
                    {costAside ? (
                      <span className="mt-0.5 block text-xs leading-5">{costAside}</span>
                    ) : copyNote ? (
                      <span className="mt-0.5 block text-xs leading-5">{copyNote}</span>
                    ) : null}
                    {hold ? (
                      <span className="mt-0.5 block text-xs leading-5 text-warning" title={hold}>
                        {hold}
                      </span>
                    ) : null}
                  </span>
                  <span className="flex shrink-0 flex-wrap items-center gap-2 sm:justify-end">
                    <span className="text-right">
                      <span className="block text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Total guardado</span>
                      <span className="text-sm font-semibold tabular-nums whitespace-nowrap">{formatCop(order.total)}</span>
                    </span>
                    <span className="inline-flex flex-wrap items-center gap-1.5">
                      <StatusPill status={order.status} />
                      {order.collected ? <CollectedPill /> : null}
                    </span>
                    <span className="text-sm font-semibold whitespace-nowrap text-primary">{row.cta}</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
      <AttentionSheet
        orders={storeOrders}
        guides={sizeGuides}
        priceGuides={priceGuides}
        costGuides={costGuides}
        canManageOrderMoney={canManageOrderMoney}
      />
    </section>
  );
}
