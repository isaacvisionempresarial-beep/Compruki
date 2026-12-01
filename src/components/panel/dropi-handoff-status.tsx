"use client";

import { normalizeProviderRef, type StoreOrder } from "@/lib/store-order";
import { DropiHandoffStatusBody } from "@/components/panel/dropi-handoff-status-body";

export function DropiHandoffStatus({ order }: { order: StoreOrder }) {
  const written = normalizeProviderRef(order.providerRef ?? "");

  return (
    <section className="elevate-1 rounded-[14px] border border-line bg-card px-3 py-3" aria-labelledby="sync-numero-estado">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Estado</p>
      <h2 id="sync-numero-estado" className="mt-0.5 text-sm font-semibold">Número anotado</h2>
      <DropiHandoffStatusBody written={written} />
    </section>
  );
}
