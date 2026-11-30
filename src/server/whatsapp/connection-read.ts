import { createAdminSupabase } from "@/lib/supabase/admin";
import { getPilotTenantId } from "@/server/tenant";
import {
  mapConnectionRow,
  type ConnectionRow,
  type WhatsAppConnectionState,
} from "@/server/whatsapp/connection-types";

export async function probeWhatsAppTables(): Promise<boolean> {
  try {
    const supabase = createAdminSupabase();
    const { error } = await supabase.from("whatsapp_connections").select("id").limit(1);
    return !error;
  } catch {
    return false;
  }
}

export async function readWhatsAppConnection(tenantId?: string): Promise<WhatsAppConnectionState> {
  const id = tenantId ?? (await getPilotTenantId());
  try {
    const supabase = createAdminSupabase();
    const { data, error } = await supabase
      .from("whatsapp_connections")
      .select(
        "id, status, phone_number_id, business_account_id, display_phone_number, verified_name, quality_rating, last_checked_at, last_inbound_at, last_error, detail",
      )
      .eq("tenant_id", id)
      .eq("provider", "meta_cloud")
      .maybeSingle();
    if (error) return mapConnectionRow(null);
    return mapConnectionRow((data as ConnectionRow | null) ?? null);
  } catch {
    return mapConnectionRow(null);
  }
}