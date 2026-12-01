import type { DropiQueueSnapshot } from "@/lib/dropi-provider";
import { createAdminSupabase } from "@/lib/supabase/admin";
import { getPilotTenantId } from "@/server/tenant";
import type { LinkRow } from "@/server/dropi-connection-core";
import { buildDropiQueueSnapshot } from "@/server/dropi-connection-read-snapshot-build";
import { dropiQueueReadFailure } from "@/server/dropi-connection-read-snapshot-failure";

export async function loadDropiQueueSnapshot(): Promise<DropiQueueSnapshot> {
  const tenantId = await getPilotTenantId();
  const supabase = createAdminSupabase();
  const connection = await supabase.from("provider_connections").select("status, detail, credential_ref")
    .eq("tenant_id", tenantId).eq("provider", "dropi").maybeSingle();
  if (connection.error) return dropiQueueReadFailure("conexión", connection.error.message);
  const links = await supabase
    .from("provider_order_links")
    .select("order_id, order_number, sync_status, external_order_id, idempotency_key")
    .eq("tenant_id", tenantId).eq("provider", "dropi")
    .order("created_at", { ascending: false }).limit(50);
  if (links.error) return dropiQueueReadFailure("cola", links.error.message);
  return buildDropiQueueSnapshot({
    detail: connection.data?.detail, credentialRef: connection.data?.credential_ref,
    links: (links.data ?? []) as LinkRow[],
  });
}
