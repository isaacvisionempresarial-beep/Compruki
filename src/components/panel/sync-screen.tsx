"use client";

import Link from "next/link";
import { SyncAnnotatePanel } from "@/components/panel/sync-annotate-panel";
import { SyncNotedPanel } from "@/components/panel/sync-noted-panel";
import { SyncQueuePanel } from "@/components/panel/sync-queue-panel";
import { usePanelQuery } from "@/components/panel/panel-shell";
import { SYNC_SECTION_IDS, type StoreOrder } from "@/lib/store-order";
import type { DropiQueuedJob } from "@/lib/dropi-provider";
import { usePanelSectionHash } from "@/lib/use-panel-section-hash";

export function SyncScreen({
  orders,
  jobs,
  tableReady,
  tableDetail,
  canEnqueue,
}: {
  orders: StoreOrder[];
  jobs: DropiQueuedJob[];
  tableReady: boolean;
  tableDetail: string;
  canEnqueue: boolean;
}) {
  const query = usePanelQuery().trim().toLocaleLowerCase("es");

  usePanelSectionHash(SYNC_SECTION_IDS);

  return (
    <div className="mx-auto max-w-[1600px] pb-8">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Operación</p>
      <h1 className="mt-0.5 text-[24px] leading-7 font-extrabold tracking-tight">Sincronización</h1>
      <p className="mt-1 max-w-2xl text-sm leading-5 text-muted">
        Flujo manual mientras Dropi está en pausa: copia la entrega y anota el número del proveedor. Aquí no hay envío
        automático. El total guardado no cambia.
      </p>
      <nav aria-label="Vista" className="mt-3 flex flex-wrap items-center gap-2">
        <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vista</span>
        <Link href="/panel/conexiones" className="inline-flex h-9 items-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold text-ink hover:bg-subtle">
          Abrir conexiones
        </Link>
      </nav>

      <SyncQueuePanel orders={orders} jobs={jobs} tableReady={tableReady} tableDetail={tableDetail} canEnqueue={canEnqueue} />
      <SyncAnnotatePanel orders={orders} query={query} />
      <SyncNotedPanel orders={orders} query={query} />
    </div>
  );
}