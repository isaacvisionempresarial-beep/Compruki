"use client";

import { DropiCopy } from "@/components/panel/dropi-handoff-copy";
import { DropiRefForm } from "@/components/panel/dropi-handoff-ref-form";
import { normalizeProviderRef, type StoreOrder } from "@/lib/store-order";

export function DropiHandoff({ order }: { order: StoreOrder }) {
  const written = normalizeProviderRef(order.providerRef ?? "");

  return (
    <div className="mt-5 space-y-3">
      <section className="elevate-1 rounded-[14px] border border-line bg-card px-3 py-3" aria-labelledby="sync-numero-estado">
        <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Estado</p>
        <h2 id="sync-numero-estado" className="mt-0.5 text-sm font-semibold">
          Número anotado
        </h2>
        {written ? (
          <>
            <p className="mt-2 text-sm font-extrabold">{written}</p>
            <p className="mt-1 text-xs leading-5 text-muted">
              Quedó escrito a mano. Dropi no está conectado: no es una guía y no se envió desde aquí.
            </p>
          </>
        ) : (
          <div className="mt-2">
            <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vacío</p>
            <p className="mt-0.5 text-sm font-extrabold text-warning">Sin anotar</p>
            <p className="mt-1 text-xs leading-5 text-muted">
              Dropi no está conectado. Todavía no hay un número anotado en este pedido.
            </p>
          </div>
        )}
      </section>

      <div className="grid items-start gap-3 lg:grid-cols-2">
        <section className="elevate-1 rounded-[14px] border border-line bg-card px-3 py-2" aria-labelledby="sync-datos">
          <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Copia</p>
          <h2 id="sync-datos" className="mt-0.5 text-sm font-semibold">
            Datos para Dropi
          </h2>
          <p className="mt-1 text-xs leading-5 text-muted">
            Dropi no está conectado. Se copian a mano; desde aquí no se crea el pedido ni cobra. El total guardado no
            cambia.
          </p>
          <DropiCopy order={order} />
        </section>
        <section className="elevate-1 rounded-[14px] border border-line bg-card px-3 py-2" aria-labelledby="sync-anotar">
          <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Número</p>
          <h2 id="sync-anotar" className="mt-0.5 text-sm font-semibold">
            Anotar el número
          </h2>
          <DropiRefForm order={order} />
        </section>
      </div>
    </div>
  );
}
