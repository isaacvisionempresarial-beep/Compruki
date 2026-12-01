"use client";

import { SyncAnnotatePanel } from "@/components/panel/sync-annotate-panel";
import { SyncNotedPanel } from "@/components/panel/sync-noted-panel";
import { SyncQueuePanel } from "@/components/panel/sync-queue-panel";
import { SyncScreenHeader } from "@/components/panel/sync-screen-header";
import { useSyncScreenQuery } from "@/components/panel/use-sync-screen-query";
import type { StoreOrder } from "@/lib/store-order";
import type { DropiQueuedJob } from "@/lib/dropi-provider";

export function SyncScreen({ orders, jobs, tableReady, tableDetail, canEnqueue }: { orders: StoreOrder[]; jobs: DropiQueuedJob[]; tableReady: boolean; tableDetail: string; canEnqueue: boolean }) {
  const query = useSyncScreenQuery();
  return (
    <div className="mx-auto max-w-[1600px] pb-8">
      <SyncScreenHeader />
      <SyncQueuePanel orders={orders} jobs={jobs} tableReady={tableReady} tableDetail={tableDetail} canEnqueue={canEnqueue} />
      <SyncAnnotatePanel orders={orders} query={query} />
      <SyncNotedPanel orders={orders} query={query} />
    </div>
  );
}
