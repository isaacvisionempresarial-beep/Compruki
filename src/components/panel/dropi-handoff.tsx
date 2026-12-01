"use client";

import { DropiHandoffDataSection } from "@/components/panel/dropi-handoff-data-section";
import { DropiHandoffStatus } from "@/components/panel/dropi-handoff-status";
import { DropiRefForm } from "@/components/panel/dropi-handoff-ref-form";
import type { StoreOrder } from "@/lib/store-order";

export function DropiHandoff({ order }: { order: StoreOrder }) {
  return (
    <div className="mt-5 space-y-3">
      <DropiHandoffStatus order={order} />
      <div className="grid items-start gap-3 lg:grid-cols-2">
        <DropiHandoffDataSection order={order} />
        <section className="elevate-1 rounded-[14px] border border-line bg-card px-3 py-2" aria-labelledby="sync-anotar">
          <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Número</p><h2 id="sync-anotar" className="mt-0.5 text-sm font-semibold">Anotar el número</h2>
          <DropiRefForm order={order} />
        </section>
      </div>
    </div>
  );
}
