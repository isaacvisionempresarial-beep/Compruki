"use client";

import Link from "next/link";
import { dropiHandoffText, orderFocusHref, type StoreOrder } from "@/lib/store-order";

export function DispatchSheetRow({
  order,
  copiedId,
  failedId,
  onCopy,
}: {
  order: StoreOrder;
  copiedId: string | null;
  failedId: string | null;
  onCopy: (id: string, value: string) => void;
}) {
  const handoff = dropiHandoffText(order);

  return (
    <li className="elevate-1 rounded-[14px] border border-line bg-card px-3 py-2.5">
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
            onClick={() => void onCopy(order.id, handoff)}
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
}