import type { DropiQueuedJob } from "@/lib/dropi-provider";
import type { StoreOrder } from "@/lib/store-order";

export type SyncQueuePanelProps = {
  orders: StoreOrder[];
  jobs: DropiQueuedJob[];
  tableReady: boolean;
  tableDetail: string;
  canEnqueue: boolean;
};