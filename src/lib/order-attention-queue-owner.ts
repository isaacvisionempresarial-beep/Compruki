const OWNER_MONEY_QUEUE = new Set(["cola-cobro", "cola-flete-devolucion", "cola-costo", "cola-costo-hoy"]);

export function attentionQueueIsOwnerMoney(id: string) {
  return OWNER_MONEY_QUEUE.has(id);
}