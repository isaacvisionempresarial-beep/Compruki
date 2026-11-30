"use server";

import { dropiAdapter } from "@/lib/dropi-provider";
import { validateProviderRef } from "@/lib/store-order";
import { createAdminSupabase } from "@/lib/supabase/admin";
import { listOrders } from "@/server/order-store";
import { assertPanelAccess } from "@/server/panel-auth";
import { getPilotTenantId } from "@/server/tenant";
import { type LinkRow, QUEUE_NOTE, RECONCILED_DETAIL } from "@/server/dropi-connection-core";

export async function reconcileNotedDropiNumbers() {
  const access = await assertPanelAccess();
  if (!access) return;
  const tenantId = await getPilotTenantId();
  const supabase = createAdminSupabase();
  const [orders, links] = await Promise.all([
    listOrders(),
    supabase
      .from("provider_order_links")
      .select("id, order_id, order_number, sync_status, external_order_id, idempotency_key")
      .eq("tenant_id", tenantId)
      .eq("provider", "dropi")
      .limit(200),
  ]);
  if (links.error) return;

  const linkByOrder = new Map((links.data as LinkRow[]).map((row) => [row.order_id, row]));
  for (const order of orders) {
    const noted = validateProviderRef(order.providerRef ?? "").value;
    const link = linkByOrder.get(order.id);
    const stableKey = /^[0-9a-f-]{36}$/i.test(order.idempotencyKey);
    const idempotencyKey = link?.idempotency_key || (stableKey ? `dropi:${order.idempotencyKey}` : "");
    if (noted) {
      if (!idempotencyKey) continue;
      if (link?.external_order_id === noted) {
        await supabase
          .from("integration_jobs")
          .update({ status: "bloqueado", next_run_at: null, last_detail: RECONCILED_DETAIL })
          .eq("tenant_id", tenantId)
          .eq("idempotency_key", idempotencyKey)
          .neq("last_detail", RECONCILED_DETAIL);
        continue;
      }
      if (!link) {
        const inserted = await supabase.from("provider_order_links").insert({
          tenant_id: tenantId,
          order_id: order.id,
          order_number: order.number,
          provider: "dropi",
          external_order_id: noted,
          idempotency_key: idempotencyKey,
          sync_status: "bloqueado",
        });
        if (inserted.error && inserted.error.code !== "23505") continue;
      } else {
        await supabase
          .from("provider_order_links")
          .update({ external_order_id: noted, sync_status: "bloqueado", order_number: order.number })
          .eq("id", link.id);
      }
      await writeBlockedJob(supabase, tenantId, order.id, order.number, idempotencyKey, RECONCILED_DETAIL);
      continue;
    }
    if (link?.external_order_id) {
      await supabase.from("provider_order_links").update({ external_order_id: null, sync_status: "bloqueado" }).eq("id", link.id);
      await writeBlockedJob(supabase, tenantId, order.id, order.number, idempotencyKey, dropiAdapter.createOrder().detail);
    }
  }
}

export async function writeBlockedJob(
  supabase: ReturnType<typeof createAdminSupabase>,
  tenantId: string,
  orderId: string,
  orderNumber: string,
  idempotencyKey: string,
  detail: string,
) {
  const existing = await supabase
    .from("integration_jobs")
    .select("id")
    .eq("tenant_id", tenantId)
    .eq("idempotency_key", idempotencyKey)
    .maybeSingle();
  if (existing.error) return;
  if (!existing.data) {
    await supabase.from("integration_jobs").insert({
      tenant_id: tenantId,
      job_type: "enviar_pedido",
      status: "bloqueado",
      attempts: 0,
      next_run_at: null,
      correlation_id: orderId,
      order_number: orderNumber,
      idempotency_key: idempotencyKey,
      last_detail: detail,
    });
    return;
  }
  await supabase
    .from("integration_jobs")
    .update({ status: "bloqueado", next_run_at: null, last_detail: detail, order_number: orderNumber })
    .eq("id", existing.data.id);
}
