import { createAdminSupabase } from "@/lib/supabase/admin";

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
