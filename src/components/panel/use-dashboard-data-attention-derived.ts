import { attentionQueueIsOwnerMoney, awaitsDropiNumber, needsClosedDropiNumber, needsIncidenceDropiNumber, type StoreOrder } from "@/lib/store-order";

type AttentionQueue = { id: string; rows: unknown[] };

export function dashboardAttentionOrderWork(attention: AttentionQueue[], canManageOrderMoney: boolean) {
  let yours = 0; let ownerMoney = 0;
  for (const queue of attention) {
    if (!canManageOrderMoney && attentionQueueIsOwnerMoney(queue.id)) ownerMoney += queue.rows.length;
    else yours += queue.rows.length;
  }
  return { yours, ownerMoney };
}

export function dashboardAttentionSyncWorkCount(storeOrders: StoreOrder[]) {
  return storeOrders.filter((order) => awaitsDropiNumber(order) || needsIncidenceDropiNumber(order) || needsClosedDropiNumber(order)).length;
}
