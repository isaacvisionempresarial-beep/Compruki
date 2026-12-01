import type { DropiEnqueueState } from "@/lib/dropi-provider";
import { createAdminSupabase } from "@/lib/supabase/admin";
import { missingTable } from "@/server/dropi-connection-core";
import { getPilotTenantId } from "@/server/tenant";

export async function readExistingDropiQueueLink(orderId: string): Promise<
  | { error: DropiEnqueueState; tenantId?: undefined; supabase?: undefined; alreadyQueued?: undefined }
  | { error: null; tenantId: string; supabase: ReturnType<typeof createAdminSupabase>; alreadyQueued: boolean; reconciled: boolean }
> {
  const tenantId = await getPilotTenantId();
  const supabase = createAdminSupabase();
  const existing = await supabase
    .from("provider_order_links")
    .select("id, external_order_id")
    .eq("tenant_id", tenantId)
    .eq("provider", "dropi")
    .eq("order_id", orderId)
    .maybeSingle();
  if (existing.error) {
    return {
      error: {
        error: missingTable(existing.error.message)
          ? "Falta la tabla de la cola. Corre 011_dropi_connection.sql en Supabase. El pedido no cambió."
          : "No se pudo leer la cola. El pedido no cambió.",
        message: null,
      },
    };
  }
  return {
    error: null,
    tenantId,
    supabase,
    alreadyQueued: Boolean(existing.data),
    reconciled: Boolean(existing.data?.external_order_id),
  };
}
