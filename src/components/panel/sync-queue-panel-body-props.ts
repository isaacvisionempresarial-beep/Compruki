import type { SyncQueuePanelProps } from "@/components/panel/sync-queue-panel-props";
import type { partitionSyncQueuePanel } from "@/components/panel/sync-queue-panel-derived";
import type { useSyncQueuePanelActions } from "@/components/panel/use-sync-queue-panel-actions";

export type SyncQueuePanelBodyProps = Pick<SyncQueuePanelProps, "jobs" | "tableReady" | "tableDetail" | "canEnqueue"> & ReturnType<typeof useSyncQueuePanelActions> & ReturnType<typeof partitionSyncQueuePanel>;
