"use client";

import Link from "next/link";
import { useState } from "react";
import {
  dispatchSheetOrders,
  dispatchSheetText,
  dropiHandoffText,
  orderFocusHref,
  type StoreOrder,
} from "@/lib/store-order";

export function DispatchSheet({ orders, moved }: { orders: StoreOrder[]; moved: boolean }) {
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
