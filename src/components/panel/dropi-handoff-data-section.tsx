"use client";

import { DropiCopy } from "@/components/panel/dropi-handoff-copy";
import type { StoreOrder } from "@/lib/store-order";

export function DropiHandoffDataSection({ order }: { order: StoreOrder }) {
  return (
    <section className="elevate-1 rounded-[14px] border border-line bg-card px-3 py-2" aria-labelledby="sync-datos">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Copia</p>
      <h2 id="sync-datos" className="mt-0.5 text-sm font-semibold">Datos para Dropi</h2>
      <p className="mt-1 text-xs leading-5 text-muted">Dropi no está conectado. Se copian a mano; desde aquí no se crea el pedido ni cobra. El total guardado no cambia.</p>
      <DropiCopy order={order} />
    </section>
  );
}
