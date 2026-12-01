import type { DropiQueuedJob } from "@/lib/dropi-provider";
import { awaitsDropiNumber, type StoreOrder } from "@/lib/store-order";

export function partitionSyncQueuePanel(
  orders: StoreOrder[],
  jobs: DropiQueuedJob[],
) {
  const queuedIds = new Set(jobs.map((job) => job.orderId));
  const waiting = orders.filter((order) => awaitsDropiNumber(order) && !queuedIds.has(order.id));
  const blockedJobs = jobs.filter((job) => job.status === "bloqueado");
  const noticeJobs = jobs.filter((job) => job.status === "aviso");
  const reconciledJobs = jobs.filter((job) => job.status === "conciliado");
  return { waiting, blockedJobs, noticeJobs, reconciledJobs };
}