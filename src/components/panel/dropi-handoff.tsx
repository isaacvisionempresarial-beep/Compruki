"use client";

import { DropiCopy } from "@/components/panel/dropi-handoff-copy";
import { DropiHandoffStatus } from "@/components/panel/dropi-handoff-status";
import { DropiRefForm } from "@/components/panel/dropi-handoff-ref-form";
import type { StoreOrder } from "@/lib/store-order";

export function DropiHandoff({ order }: { order: StoreOrder }) {
  return (
    <div className="mt-5 space-y-3">
      <DropiHandoffStatus order={order} />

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