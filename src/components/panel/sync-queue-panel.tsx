"use client";

import { SyncQueuePanelBody } from "@/components/panel/sync-queue-panel-body";
import { partitionSyncQueuePanel } from "@/components/panel/sync-queue-panel-derived";
import { useSyncQueuePanelActions } from "@/components/panel/use-sync-queue-panel-actions";
import type { SyncQueuePanelProps } from "@/components/panel/sync-queue-panel-props";

export function SyncQueuePanel({ orders, jobs, tableReady, tableDetail, canEnqueue }: SyncQueuePanelProps) {
  const actions = useSyncQueuePanelActions(); const parts = partitionSyncQueuePanel(orders, jobs);
  return <SyncQueuePanelBody jobs={jobs} tableReady={tableReady} tableDetail={tableDetail} canEnqueue={canEnqueue} {...actions} {...parts} />;
}
