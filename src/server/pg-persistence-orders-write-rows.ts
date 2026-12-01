import type { StoreOrder } from "@/lib/store-order";

export function orderRowsForUpsert(orders: StoreOrder[], tenantId: string, now: string) {
  return orders.map((order) => ({
    id: order.id,
    tenant_id: tenantId,
    number: order.number,
    phone: order.phone,
    idempotency_key: order.idempotencyKey,
    created_at: order.createdAt,
    customer_user_id: order.customerUserId ?? null,
    status: order.status,
    customer_name: order.customerName ?? "",
    total: order.total ?? 0,
    collected: Boolean(order.collected),
    updated_at: now,
    document: order,
  }));
}

export function legacyOrderRows(
  rows: ReturnType<typeof orderRowsForUpsert>,
) {
  return rows.map(
    ({
      customer_user_id: _c,
      status: _s,
      customer_name: _n,
      total: _t,
      collected: _col,
      updated_at: _u,
      ...rest
    }) => rest,
  );
}
